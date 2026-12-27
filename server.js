const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Initialize SQLite Database
const dbFile = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbFile, (err) => {
  if (err) {
    console.error('Error opening database', err.message);
  } else {
    console.log('Connected to SQLite database.');
  }
});

// Create Tables
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS subjects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    attended INTEGER DEFAULT 0,
    total INTEGER DEFAULT 0,
    target INTEGER DEFAULT 75
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    subjectName TEXT NOT NULL,
    status TEXT NOT NULL,
    date TEXT NOT NULL
  )`);
});

// API Routes

// 1. Get all subjects and history
app.get('/api/data', (req, res) => {
  db.all(`SELECT * FROM subjects`, [], (err, subjects) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    db.all(`SELECT * FROM history ORDER BY id DESC`, [], (err, history) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ subjects, history });
    });
  });
});

// 2. Add Subject
app.post('/api/subjects', (req, res) => {
  const { name, attended, total, target } = req.body;
  if (!name) {
    return res.status(400).json({ error: 'Subject name is required' });
  }

  const query = `INSERT INTO subjects (name, attended, total, target) VALUES (?, ?, ?, ?)`;
  db.run(query, [name, attended || 0, total || 0, target || 75], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ id: this.lastID, name, attended: attended || 0, total: total || 0, target: target || 75 });
  });
});

// 3. Update Subject
app.put('/api/subjects/:id', (req, res) => {
  const { id } = req.params;
  const { name, attended, total, target } = req.body;

  const query = `UPDATE subjects SET name = ?, attended = ?, total = ?, target = ? WHERE id = ?`;
  db.run(query, [name, attended, total, target, id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Success', changes: this.changes });
  });
});

// 4. Delete Subject
app.delete('/api/subjects/:id', (req, res) => {
  const { id } = req.params;
  db.run(`DELETE FROM subjects WHERE id = ?`, [id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Deleted', changes: this.changes });
  });
});

// 5. Mark Attendance (Present / Absent)
app.post('/api/subjects/:id/attendance', (req, res) => {
  const { id } = req.params;
  const { status } = req.body; // 'Present' or 'Absent'

  db.get(`SELECT * FROM subjects WHERE id = ?`, [id], (err, subject) => {
    if (err || !subject) {
      return res.status(404).json({ error: 'Subject not found' });
    }

    const newTotal = subject.total + 1;
    const newAttended = status === 'Present' ? subject.attended + 1 : subject.attended;

    db.run(`UPDATE subjects SET attended = ?, total = ? WHERE id = ?`, [newAttended, newTotal, id], (err) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      // Record History
      const now = new Date();
      const dateStr = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
      db.run(`INSERT INTO history (subjectName, status, date) VALUES (?, ?, ?)`, [subject.name, status, dateStr], (err) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }
        res.json({ message: 'Attendance recorded', attended: newAttended, total: newTotal });
      });
    });
  });
});

// 6. Clear History
app.delete('/api/history', (req, res) => {
  db.run(`DELETE FROM history`, [], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'History cleared' });
  });
});

// 7. Delete single history log
app.delete('/api/history/:id', (req, res) => {
  const { id } = req.params;
  db.run(`DELETE FROM history WHERE id = ?`, [id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Log deleted' });
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
