const Task = require('../models/Task');

// Get all tasks
const getAllTasks = async () => {
    return await Task.find();
};

// Get single task by ID
const getTaskById = async (id) => {
    return await Task.findById(id);
};

// Create a new task
const createTask = async (taskData) => {
    const task = new Task(taskData);
    return await task.save();
};

// Update task - Full update (PUT)
const updateTask = async (id, taskData) => {
    return await Task.findByIdAndUpdate(id, taskData, { new: true });
};

// Update task - Partial update (PATCH)
const updateTaskStatus = async (id, taskData) => {
    return await Task.findByIdAndUpdate(id, taskData, { new: true });
};

// Delete a task
const deleteTask = async (id) => {
    return await Task.findByIdAndDelete(id);
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    updateTaskStatus,
    deleteTask
};