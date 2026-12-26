// Express middleware: validate :roomId route parameter
const validateRoom = (req, res, next) => {
  const roomId = (req.params.roomId || '').trim();

  if (!roomId) {
    return res.status(400).json({ message: 'Room ID is required.' });
  }
  if (roomId.length > 50) {
    return res.status(400).json({ message: 'Room ID is too long (max 50 chars).' });
  }

  req.roomId = roomId;
  next();
};

module.exports = { validateRoom };
