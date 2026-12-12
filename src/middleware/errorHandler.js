const HttpError = require('./HttpError');

function notFound(req, res, next) {
  next(new HttpError(404, 'Route not found'));
}

// Express knows this is an error handler because it has four parameters
function errorHandler(err, req, res, next) {
  let status = 500;
  let message = 'Something went wrong on the server';

  if (err.type === 'entity.parse.failed') {
    status = 400;
    message = 'Invalid JSON in request body';
  } else if (err.name === 'ValidationError') {
    status = 400;
    message = Object.values(err.errors).map((e) => e.message).join(', ');
  } else if (['MongoNetworkError', 'MongoServerSelectionError', 'MongooseServerSelectionError'].includes(err.name)) {
    status = 503;
    message = 'Database is not available';
  } else if (err.status >= 400 && err.status < 500) {
    status = err.status;
    message = err.message;
  }

  // Full details stay in the server terminal only
  if (status >= 500) console.error(err);

  res.status(status).json({ error: message });
}

module.exports = { notFound, errorHandler };
