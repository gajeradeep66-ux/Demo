const express = require('express');
const { getMessagesByRoom } = require('../controllers/messageController');
const { validateRoom } = require('../middleware/validateRoomMiddleware');

const router = express.Router();

router.get('/:roomId', validateRoom, getMessagesByRoom);

module.exports = router;
