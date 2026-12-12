const mongoose = require('mongoose');
const HttpError = require('./HttpError');

const ALLOWED = ['title', 'description', 'isCompleted', 'dueDate'];

// Stops invalid IDs before they reach the database
function validateId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw new HttpError(400, 'Invalid task ID format');
  }
  next();
}

// Checks field names and data types. Mongoose checks required and length rules.
function validateBody(req, res, next) {
  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body) || Object.keys(body).length === 0) {
    throw new HttpError(400, 'Request body must be a non-empty JSON object');
  }

  const unknown = Object.keys(body).filter((key) => !ALLOWED.includes(key));
  if (unknown.length) throw new HttpError(400, `Unknown field(s): ${unknown.join(', ')}`);

  const { title, description, isCompleted, dueDate } = body;
  if (title !== undefined && typeof title !== 'string') {
    throw new HttpError(400, 'title must be a string');
  }
  if (description !== undefined && typeof description !== 'string') {
    throw new HttpError(400, 'description must be a string');
  }
  if (isCompleted !== undefined && typeof isCompleted !== 'boolean') {
    throw new HttpError(400, 'isCompleted must be true or false');
  }
  if (dueDate !== undefined && dueDate !== null &&
      (typeof dueDate !== 'string' || Number.isNaN(Date.parse(dueDate)))) {
    throw new HttpError(400, 'dueDate must be a valid date string, for example 2026-12-31');
  }
  next();
}

module.exports = { validateId, validateBody };
