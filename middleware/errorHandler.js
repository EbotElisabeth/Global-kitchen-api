module.exports = (err, req, res, next) => {
  if (err.message === 'Recipe not found') {
    return res.status(404).json({ error: err.message });
  }

  res.status(500).json({
    error: err.message || 'Server Error'
  });
};
