const notFound = (req, res) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
};

// Express error-handling middleware (4 args required)
const errorHandler = (err, req, res, next) => {
  console.error('Server error:', err.message);
  const statusCode = res.statusCode >= 400 ? res.statusCode : 500;
  res.status(statusCode).json({
    message: err.message || 'Internal server error.',
  });
};

module.exports = { notFound, errorHandler };
