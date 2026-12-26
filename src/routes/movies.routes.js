const express = require('express');
const controller = require('../controllers/movies.controller');
const validate = require('../middleware/validate');
const methodNotAllowed = require('../middleware/methodNotAllowed');
const movie = require('../models/movies.model');

const router = express.Router();

router.route('/')
  .get(controller.getAll)
  .post(validate(movie.validate), controller.create)
  .all(methodNotAllowed('GET, POST'));

router.route('/:id')
  .get(controller.getOne)
  .put(validate(movie.validate), controller.replace)
  .patch(validate(movie.validate, true), controller.update)
  .delete(controller.remove)
  .all(methodNotAllowed('GET, PUT, PATCH, DELETE'));

module.exports = router;
