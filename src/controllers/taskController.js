const Task = require('../models/Task');
const HttpError = require('../middleware/HttpError');

// Express 5 sends errors from async functions to the error handler automatically

async function findTaskOr404(id) {
  const task = await Task.findById(id);
  if (!task) throw new HttpError(404, 'Task not found');
  return task;
}

async function createTask(req, res) {
  const task = await Task.create(req.body);
  res.status(201).json(task);
}

async function getTasks(req, res) {
  const { completed } = req.query;
  const filter = {};
  if (completed !== undefined) {
    if (completed !== 'true' && completed !== 'false') {
      throw new HttpError(400, 'completed must be true or false');
    }
    filter.isCompleted = completed === 'true';
  }
  const tasks = await Task.find(filter).sort({ createdAt: -1 });
  res.status(200).json(tasks);
}

async function getTask(req, res) {
  res.status(200).json(await findTaskOr404(req.params.id));
}

async function updateTask(req, res) {
  const task = await findTaskOr404(req.params.id);
  task.set(req.body);
  await task.save(); // runs schema validation and updates updatedAt
  res.status(200).json(task);
}

async function deleteTask(req, res) {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) throw new HttpError(404, 'Task not found');
  res.status(204).end();
}

module.exports = { createTask, getTasks, getTask, updateTask, deleteTask };
