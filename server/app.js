const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();

// Middleware to allow the frontend to communicate with the backend
app.use(cors());
app.use(express.json());

// Database connection configuration
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root', // <-- CHANGE THIS TO YOUR MYSQL PASSWORD
    database: 'task_db'
});

// Test the database connection
db.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL database!');
});

// API Route: Get all tasks
app.get('/tasks', (req, res) => {
    db.query('SELECT * FROM tasks', (err, results) => {
        if (err) {
            res.status(500).send('Database error');
            return;
        }
        res.json(results); // Sends the data back as JSON
    });
});

// Start the server
// ... (keep your existing code above) ...

// API Route: Add a new task
app.post('/tasks', (req, res) => {
    const { title } = req.body;
    if (!title) {
        return res.status(400).send('Title is required');
    }

    const query = 'INSERT INTO tasks (title) VALUES (?)';
    db.query(query, [title], (err, result) => {
        if (err) {
            res.status(500).send('Database error');
            return;
        }
        res.status(201).send({ id: result.insertId, title, status: 'pending' });
    });
});

// API Route: Update task status
app.put('/tasks/:id', (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    db.query('UPDATE tasks SET status = ? WHERE id = ?', [status, id], (err) => {
        if (err) return res.status(500).send(err);
        res.send('Updated');
    });
});

// API Route: Delete a task
app.delete('/tasks/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM tasks WHERE id = ?', [id], (err) => {
        if (err) return res.status(500).send(err);
        res.send('Deleted');
    });
});
app.listen(3000, () => console.log('Server running on port 3000'));