const express = require('express');
const router = express.Router();

// This array will act as our "Database"
let tasks = [];
let currentId = 1;

// 1. GET /tasks - Fetch all tasks
router.get('/', (req, res) => {
    res.json(tasks);
});

// 2. POST /tasks - Create a new task
router.post('/', (req, res) => {
    const { title, description } = req.body;

    // Validation: Title is required
    if (!title) {
        return res.status(400).json({ error: 'Title is required' });
    }

    const newTask = {
        id: currentId++,
        title,
        description: description || '',
        status: 'pending',
        created_at: new Date().toISOString()
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

// 3. PUT /tasks/:id - Update a task (Mark as completed or change details)
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { title, description, status } = req.body;

    const taskIndex = tasks.findIndex(t => t.id == id);

    if (taskIndex === -1) {
        return res.status(404).json({ error: 'Task not found' });
    }

    // Update fields if they are provided
    const task = tasks[taskIndex];
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (status !== undefined) task.status = status;

    res.json(task);
});

// 4. DELETE /tasks/:id - Delete a task
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const initialLength = tasks.length;

    // Filter out the task with the given ID
    tasks = tasks.filter(t => t.id != id);

    if (tasks.length === initialLength) {
        return res.status(404).json({ error: 'Task not found' });
    }

    res.status(204).send(); // 204 means "No Content" (Successful delete)
});

module.exports = router;