const Message = require('../models/Message');

// GET /api/messages/:roomId
const getMessagesByRoom = async (req, res, next) => {
  try {
    const messages = await Message.find({ roomId: req.roomId })
      .sort({ createdAt: 1 })
      .limit(100)
      .lean();

    return res.json(messages);
  } catch (err) {
    next(err);
  }
};

module.exports = { getMessagesByRoom };
