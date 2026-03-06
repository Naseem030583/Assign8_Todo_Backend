const taskService = require('../services/taskService');

// Get all tasks
const getAllTasks = async (req, res) => {
    try {
        const tasks = await taskService.getAllTasks();
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get single task by ID
const getTaskById = async (req, res) => {
    try {
        const task = await taskService.getTaskById(req.params.id);
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a new task
const createTask = async (req, res) => {
    try {
        if (!req.body.title) {
            return res.status(400).json({ message: "Title is required" });
        }
        const task = await taskService.createTask(req.body);
        res.status(201).json({ message: "Task added successfully !!", task });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update task - Full update (PUT)
const updateTask = async (req, res) => {
    try {
        const task = await taskService.updateTask(req.params.id, req.body);
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        res.status(200).json({ message: "Task updated successfully !!", task });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update task - Partial update (PATCH)
const updateTaskStatus = async (req, res) => {
    try {
        if (req.body.status && !["pending", "completed"].includes(req.body.status)) {
            return res.status(400).json({ message: "Invalid status. Use 'pending' or 'completed'" });
        }
        const task = await taskService.updateTaskStatus(req.params.id, req.body);
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        res.status(200).json({ message: "Task updated successfully !!", task });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete a task
const deleteTask = async (req, res) => {
    try {
        const task = await taskService.deleteTask(req.params.id);
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        res.status(200).json({ message: "Task deleted successfully !!", task });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    updateTaskStatus,
    deleteTask
};