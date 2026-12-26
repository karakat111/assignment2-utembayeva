module.exports = (check, partial = false) => (req, res, next) => {
  const body = req.body;
  const isObject = typeof body === 'object' && body !== null && !Array.isArray(body);
  const details = isObject ? check(body, partial) : ['body must be a JSON object'];

  if (details.length > 0) {
    return res.status(400).json({ error: { status: 400, message: 'Validation failed', details } });
  }
  next();
};
