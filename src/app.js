const express = require('express');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const methodNotAllowed = require('./middleware/methodNotAllowed');
const errorHandler = require('./middleware/errorHandler');
const movieRoutes = require('./routes/movies.routes');
const { getInfo } = require('./controllers/movies.controller');

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

app.route('/').get(getInfo).all(methodNotAllowed('GET'));
app.use('/api/movies', movieRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
