const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

const FILE = path.join(__dirname, '..', '..', 'data', 'movies.json');

const isText = (v) => typeof v === 'string' && v.trim() !== '';

const rules = {
  title: { check: isText, message: 'title must be a non-empty string' },
  genre: { check: isText, message: 'genre must be a non-empty string' },
  year: {
    check: (v) => Number.isInteger(v) && v >= 1888 && v <= new Date().getFullYear(),
    message: 'year must be an integer from 1888 to the current year',
  },
  rating: {
    check: (v) => typeof v === 'number' && v >= 0 && v <= 10,
    message: 'rating must be a number from 0 to 10',
  },
};

function validate(body, partial) {
  const errors = [];
  for (const [field, { check, message }] of Object.entries(rules)) {
    if (body[field] === undefined) {
      if (!partial) errors.push(`${field} is required`);
    } else if (!check(body[field])) {
      errors.push(message);
    }
  }
  return errors;
}

function pickFields(body) {
  const known = Object.keys(rules).filter((field) => body[field] !== undefined);
  return Object.fromEntries(known.map((field) => [field, body[field]]));
}

async function readAll() {
  try {
    return JSON.parse(await fs.readFile(FILE, 'utf-8'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    await writeAll([]);
    return [];
  }
}

async function writeAll(movies) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(movies, null, 2));
}

async function findAll(genre) {
  const movies = await readAll();
  if (genre === undefined) return movies;
  const wanted = String(genre).toLowerCase();
  return movies.filter((m) => m.genre.toLowerCase() === wanted);
}

async function findById(id) {
  return (await readAll()).find((m) => m.id === id);
}

async function create(body) {
  const now = new Date().toISOString();
  const movie = { id: crypto.randomUUID(), ...pickFields(body), createdAt: now, updatedAt: now };
  const movies = await readAll();
  movies.push(movie);
  await writeAll(movies);
  return movie;
}

async function save(id, body, partial) {
  const movies = await readAll();
  const index = movies.findIndex((m) => m.id === id);
  if (index === -1) return null;

  const old = movies[index];
  const base = partial ? old : { id: old.id, createdAt: old.createdAt };
  movies[index] = { ...base, ...pickFields(body), updatedAt: new Date().toISOString() };
  await writeAll(movies);
  return movies[index];
}

const replace = (id, body) => save(id, body, false);
const update = (id, body) => save(id, body, true);

async function remove(id) {
  const movies = await readAll();
  const rest = movies.filter((m) => m.id !== id);
  if (rest.length === movies.length) return false;
  await writeAll(rest);
  return true;
}

module.exports = { validate, findAll, findById, create, replace, update, remove };
