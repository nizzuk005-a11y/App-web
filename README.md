# Personal Task Manager Pro

A beautiful, feature-rich personal task manager web application that runs entirely in your browser.

## Features

### Core Functionality
- **Add Tasks**: Create tasks with priority, category, and due date
- **Complete/Uncomplete**: Mark tasks as done with a click (or press Enter on the task)
- **Delete Tasks**: Remove tasks with a slide-out animation
- **Task Persistence**: All tasks are saved in your browser's localStorage and remain after refresh

### Organization
- **Priorities**: High (🔴), Medium (🟡), Low (🔵)
- **Categories**: Work (💼), Personal (👤), Study (📚), Shopping (🛒)
- **Due Dates**: Set a due date for each task; overdue tasks are highlighted in red
- **Search**: Filter tasks by text or category name
- **Dashboard**: View total tasks, completed tasks, remaining tasks, and completion percentage

### Design
- **Modern & Clean**: Professional color scheme with smooth animations
- **Mobile-Friendly**: Fully responsive design that works on phones and tablets
- **Accessible**: Proper ARIA labels, focus-visible states, keyboard support

## How to Run the Application

### Option 1: Double-click to open
1. Navigate to the folder containing this project
2. Double-click `index.html`
3. The application will open in your default web browser

### Option 2: Using a local development server (recommended)
For the best experience, especially if you want to test features:

1. Install Python (if not already installed)
2. Open a terminal/command prompt in this folder
3. Run: `python -m http.server 8000`
4. Open your browser and visit: `http://localhost:8000`

### Option 3: Using VS Code Live Server
1. Open this folder in Visual Studio Code
2. Install the "Live Server" extension if not already installed
3. Right-click `index.html` and select "Open with Live Server"

## How to Use the Application

### Adding a Task
1. Type your task description in the input field at the top
2. Optionally set a **Priority** (Low/Medium/High)
3. Optionally select a **Category** (Work/Personal/Study/Shopping)
4. Optionally set a **Due Date** using the date picker
5. Click the `+ Add Task` button or press **Enter** on your keyboard

### Managing Tasks
- **Click on a task** to toggle it as completed/incomplete
- **Click the checkmark button** to mark a task as completed
- **Click the × button** to delete a task (with animation)
- **Use the search bar** to filter tasks by name or category

### Dashboard
- **Total**: Total number of tasks
- **Completed**: Number of completed tasks
- **Remaining**: Number of active tasks
- **Progress Bar**: Visual representation of completion percentage
  - Green: 100% complete
  - Yellow: 50% or more complete
  - Blue: Below 50% complete

## How Tasks Are Saved

All your tasks are automatically saved in your browser's **localStorage**. This means:
- Tasks remain when you refresh the page
- Tasks remain when you close and reopen the browser
- Each browser has its own storage (tasks won't sync between Chrome, Firefox, etc.)

## Publishing This Application Online

### Easiest Methods (Beginner-Friendly)

#### 1. GitHub Pages (Free, Recommended)
1. Create a GitHub account and repository
2. Upload these three files: `index.html`, `styles.css`, `app.js`
3. Go to repository Settings → Pages
4. Select "main" branch and "/" folder
5. Your site will be published at `https://<username>.github.io/<repo-name>/`

#### 2. Netlify (Free, Very Easy)
1. Go to netlify.com and create an account
2. Drag and drop the entire project folder onto the Netlify dashboard
3. Your site will be instantly live at a random URL (you can customize it)

#### 3. Vercel (Free, Developer-Friendly)
1. Go to vercel.com and create an account
2. Connect your GitHub repository
3. Vercel will automatically detect and deploy the static HTML

#### 4. Surge.sh (Free, Simple)
1. Install: `npm install -g surge`
2. Run: `surge` from within this folder
3. Follow prompts to deploy

### What Gets Published
Only the three project files will be published:
- `index.html` - Structure and content
- `styles.css` - All the beautiful styling
- `app.js` - All the functionality

No build step, npm install, or server configuration is required - it's pure HTML/CSS/JavaScript!

## Technical Details

### Built With
- **HTML5** - Structure
- **CSS3** - Styling with CSS variables for easy theming
- **Vanilla JavaScript** - No frameworks or libraries needed
- **localStorage** - Browser-based persistence

### Browser Support
- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile browsers on iOS and Android

### File Structure
```
calculator.py         (original Python calculator)
index.html           (main application)
styles.css           (all styling)
app.js               (all functionality)
README.md            (this file)
```