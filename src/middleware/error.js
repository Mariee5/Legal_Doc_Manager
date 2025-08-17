// 404
function notFound(req, res, next) {
  res.status(404).json({ message: 'Route not found' });
}

// Central error handler
function errorHandler(err, req, res, next) {
  console.error(err);
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: 'Validation error', details: err.message });
  }
  if (err.code === 11000) {
    return res.status(409).json({ message: 'Email already exists' });
  }
  res.status(err.status || 500).json({ message: err.message || 'Internal Server Error' });
}

module.exports = { notFound, errorHandler };
