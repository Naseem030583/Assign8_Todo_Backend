const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// GET all tasks
router.get('/', taskController.getAllTasks);

// GET single task by ID
router.get('/:id', taskController.getTaskById);

// POST create a new task
router.post('/', taskController.createTask);

// PUT full update a task
router.put('/:id', taskController.updateTask);

// PATCH partial update a task
router.patch('/:id', taskController.updateTaskStatus);

// DELETE a task
router.delete('/:id', taskController.deleteTask);

module.exports = router;