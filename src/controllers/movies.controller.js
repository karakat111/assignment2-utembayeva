const movie = require('../models/movies.model');

const sendNotFound = (res) =>
  res.status(404).json({ error: { status: 404, message: 'Movie not found' } });

function getInfo(req, res) {
  res.json({
    data: {
      name: 'Utembayeva Karakat',
      group: 'SE-2535',
      variant: 2,
      resource: 'movies',
      endpoints: ['GET /', 'GET /api/movies', 'GET /api/movies/:id', 'POST /api/movies',
        'PUT /api/movies/:id', 'PATCH /api/movies/:id', 'DELETE /api/movies/:id'],
    },
  });
}

async function getAll(req, res) {
  const movies = await movie.findAll(req.query.genre);
  res.json({ count: movies.length, data: movies });
}

async function getOne(req, res) {
  const found = await movie.findById(req.params.id);
  if (!found) return sendNotFound(res);
  res.json({ data: found });
}

async function create(req, res) {
  const created = await movie.create(req.body);
  res.status(201).set('Location', `/api/movies/${created.id}`).json({ data: created });
}

async function replace(req, res) {
  const updated = await movie.replace(req.params.id, req.body);
  if (!updated) return sendNotFound(res);
  res.json({ data: updated });
}

async function update(req, res) {
  const updated = await movie.update(req.params.id, req.body);
  if (!updated) return sendNotFound(res);
  res.json({ data: updated });
}

async function remove(req, res) {
  const deleted = await movie.remove(req.params.id);
  if (!deleted) return sendNotFound(res);
  res.status(204).end();
}

module.exports = { getInfo, getAll, getOne, create, replace, update, remove };
