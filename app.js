// Personal Task Manager Pro - JavaScript
// Handles priorities, categories, due dates, dashboard, search and persistence

document.addEventListener('DOMContentLoaded', initApp);

// Initialize app: load tasks from localStorage
function initApp() {
  const storedTasks = JSON.parse(localStorage.getItem('tasks')) || [];

  // Convert stored tasks to the new format if needed
  const convertedTasks = storedTasks.map(task => ({
    text: task.text || task,
    completed: task.completed || false,
    priority: task.priority || 'Medium',
    category: task.category || 'Personal',
    dueDate: task.dueDate || ''
  }));

  renderTasks(convertedTasks);

  // Update dashboard and bind event listeners
  updateDashboard();
  bindEventListeners();
}

function renderTasks(tasks) {
  const taskList = document.getElementById('taskList');

  // Filter tasks for search
  const searchTerm = document.getElementById('searchInput').value.toLowerCase();
  const filteredTasks = tasks.filter(task =>
    task.text.toLowerCase().includes(searchTerm) ||
    (task.category && task.category.toLowerCase().includes(searchTerm))
  );

  if (filteredTasks.length === 0) {
    taskList.innerHTML = `
      <div class="empty-state">
        <p>No tasks found. Add one above!</p>
      </div>
    `;
    return;
  }

  taskList.innerHTML = filteredTasks.map((task, index) => createTaskHTML(task)).join('');
}

function createTaskHTML(task) {
  // Calculate if overdue
  const isOverdue = isDueDateOverdue(task.dueDate, task.completed);

  const priorityClass = `badge-priority-${task.priority}`;
  const categoryClass = `badge-cat-${task.category.replace(/[^\w]/g, '')}` || 'badge-cat-Personal';

  return `
    <li class="task-item ${task.completed ? 'completed' : ''}" data-id="${index}">
      <div class="task-content">
        <div class="task-header">
          <h3 class="task-title">${escapeHtml(task.text)}</h3>

          <div class="task-tags">
            <span class="badge ${priorityClass}">${task.priority}</span>
            <span class="badge ${categoryClass}">${task.category}</span>
            ${task.dueDate ? `<span class="due-date ${isOverdue ? 'overdue' : ''}">${formatDate(task.dueDate)}</span>` : ''}
          </div>
        </div>

        <div class="task-actions">
          <button class="complete-btn ${task.completed ? 'done' : ''}" aria-label="${task.completed ? 'Mark incomplete' : 'Mark complete'}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20 6L9 17l-5-5"></path>
            </svg>
          </button>
          <button class="delete-btn" aria-label="Delete task">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 6L6 18M6 6l12 12"></path>
            </svg>
          </button>
        </div>
      </div>
    </li>
  `;
}

function isDueDateOverdue(dueDate, completed) {
  if (!dueDate || completed) return false;
  const due = new Date(dueDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return due < today;
}

function formatDate(dateString) {
  const options = { month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
}

// DOM elements - lazy reference
let taskInput, addBtn, prioritySelect, categorySelect, dueDateInput, searchInput, taskList;

function bindEventListeners() {
  taskInput = document.getElementById('taskInput');
  addBtn = document.getElementById('addBtn');
  prioritySelect = document.getElementById('prioritySelect');
  categorySelect = document.getElementById('categorySelect');
  dueDateInput = document.getElementById('dueDateInput');
  searchInput = document.getElementById('searchInput');
  taskList = document.getElementById('taskList');

  // Add task: button click + Enter key
  addBtn.addEventListener('click', addTask);
  taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
  });

  // Search input
  searchInput.addEventListener('input', () => {
    renderTasks(getAllTasks());
  });

  // Delegate event listeners for dynamically created task items
  taskList.addEventListener('click', (e) => {
    const li = e.target.closest('.task-item');
    if (!li) return;

    const isCompleted = li.classList.contains('completed');
    const completeBtn = li.querySelector('.complete-btn');

    // Toggle completion
    if (e.target.closest('.complete-btn') || e.target.closest('h3')) {
      li.classList.toggle('completed');
      if (completeBtn) completeBtn.classList.toggle('done');
      updateDashboard();
      saveTasks();
    }

    // Delete task
    if (e.target.closest('.delete-btn')) {
      li.style.animation = 'slideOut 0.3s ease forwards';
      setTimeout(() => {
        li.remove();
        updateDashboard();
        saveTasks();

        // Show empty state if no tasks remain
        if (taskList.children.length === 0) {
          taskList.innerHTML = `
            <div class="empty-state">
              <p>No tasks found. Add one above!</p>
            </div>
          `;
        }
      }, 300);
    }
  });
}

function addTask() {
  const text = taskInput.value.trim();

  if (!text) {
    taskInput.style.animation = 'shake 0.4s ease';
    setTimeout(() => {
      taskInput.style.animation = '';
    }, 400);
    return;
  }

  // Collect task details
  const task = {
    text,
    completed: false,
    priority: prioritySelect.value,
    category: categorySelect.value,
    dueDate: dueDateInput.value
  };

  const allTasks = getAllTasks();
  allTasks.push(task);

  saveTasksAndRender(allTasks);

  // Reset form
  taskInput.value = '';
  dueDateInput.value = '';
  prioritySelect.value = 'Medium';
  categorySelect.value = 'Personal';
  taskInput.focus();
}

function getAllTasks() {
  return document.querySelectorAll('.task-item').length > 0
    ? Array.from(document.querySelectorAll('.task-item')).map(li => {
        const priorityBadge = li.querySelector('.badge-priority-High, .badge-priority-Medium, .badge-priority-Low');
        const categoryBadge = li.querySelector('.badge-cat-Work, .badge-cat-Personal, .badge-cat-Study, .badge-cat-Shopping');

        // Extract priority text from badge class (e.g., "badge-priority-High" -> "High")
        let priority = 'Medium';
        if (priorityBadge) {
          const classList = priorityBadge.classList;
          if (classList.contains('badge-priority-High')) priority = 'High';
          else if (classList.contains('badge-priority-Medium')) priority = 'Medium';
          else if (classList.contains('badge-priority-Low')) priority = 'Low';
        }

        // Extract category text from badge class
        let category = 'Personal';
        if (categoryBadge) {
          const classList = categoryBadge.classList;
          if (classList.contains('badge-cat-Work')) category = 'Work';
          else if (classList.contains('badge-cat-Personal')) category = 'Personal';
          else if (classList.contains('badge-cat-Study')) category = 'Study';
          else if (classList.contains('badge-cat-Shopping')) category = 'Shopping';
        }

        return {
          text: li.querySelector('.task-title').textContent,
          completed: li.classList.contains('completed'),
          priority,
          category,
          dueDate: li.dataset.duedate || ''
        };
      })
    : [];
}

function saveTasks() {
  const tasks = getAllTasks();
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function saveTasksAndRender(tasks) {
  saveTasks();
  renderTasks(tasks);
  updateDashboard();
}

// Dashboard logic
function updateDashboard() {
  const tasks = getAllTasks();
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const remaining = total - completed;

  document.getElementById('totalTasks').textContent = total;
  document.getElementById('completedTasks').textContent = completed;
  document.getElementById('remainingTasks').textContent = remaining;

  // Progress bar
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  document.getElementById('progressPercent').textContent = `${percent}%`;
  document.getElementById('progressBar').style.width = `${percent}%`;

  // Update colors based on progress
  const progressPercent = document.getElementById('progressPercent');
  progressPercent.className = 'progress-percent';
  if (percent === 100) progressPercent.classList.add('success');
  else if (percent >= 50) progressPercent.classList.add('warning');
  else progressPercent.classList.add('info');
}