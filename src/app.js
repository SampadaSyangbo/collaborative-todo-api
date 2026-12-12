const express = require('express');
const taskRoutes = require('./routes/taskRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(express.json()); // reads JSON request bodies into req.body
app.use('/api/tasks', taskRoutes);
app.use(notFound);       // unknown routes
app.use(errorHandler);   // must be last

module.exports = app;
