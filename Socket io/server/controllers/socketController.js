const Message = require('../models/Message');

// Track online users per room: { roomId: [{ socketId, username }] }
const roomUsers = new Map();

const getUsersInRoom = (roomId) => roomUsers.get(roomId) || [];

function leaveCurrentRoom(io, socket) {
  const { roomId, username } = socket.data;
  if (!roomId) return;

  socket.leave(roomId);
  const remaining = getUsersInRoom(roomId).filter((u) => u.socketId !== socket.id);

  if (remaining.length === 0) {
    roomUsers.delete(roomId);
  } else {
    roomUsers.set(roomId, remaining);
  }

  io.to(roomId).emit(
    'room_users',
    remaining.map((u) => u.username)
  );
  if (username) {
    socket.to(roomId).emit('system_message', {
      id: `sys-${Date.now()}`,
      text: `${username} left the chat.`,
      createdAt: new Date().toISOString(),
    });
  }
  socket.to(roomId).emit('partner_stop_typing');

  socket.data.roomId = null;
  socket.data.username = null;
}

const registerSocketHandlers = (io) => {
  io.on('connection', (socket) => {
    console.log('Socket connected:', socket.id);

    socket.on('join_room', ({ roomId, username }) => {
      const cleanRoom = (roomId || '').trim();
      const cleanName = (username || '').trim();

      if (!cleanRoom || !cleanName) {
        socket.emit('join_error', { message: 'Name and Room ID are required.' });
        return;
      }

      const users = getUsersInRoom(cleanRoom);

      // Allow max 2 persons per room
      if (users.length >= 2 && !users.some((u) => u.socketId === socket.id)) {
        socket.emit('room_full', {
          message: `Room "${cleanRoom}" already has 2 people.`,
        });
        return;
      }

      if (socket.data.roomId) {
        leaveCurrentRoom(io, socket);
      }

      socket.join(cleanRoom);
      socket.data.roomId = cleanRoom;
      socket.data.username = cleanName;

      const updated = [
        ...users.filter((u) => u.socketId !== socket.id),
        { socketId: socket.id, username: cleanName },
      ];
      roomUsers.set(cleanRoom, updated);

      socket.emit('joined_room', { roomId: cleanRoom, username: cleanName });
      io.to(cleanRoom).emit(
        'room_users',
        updated.map((u) => u.username)
      );
      socket.to(cleanRoom).emit('system_message', {
        id: `sys-${Date.now()}`,
        text: `${cleanName} joined the chat.`,
        createdAt: new Date().toISOString(),
      });
    });

    socket.on('send_message', async ({ roomId, sender, text }) => {
      const cleanRoom = (roomId || socket.data.roomId || '').trim();
      const cleanSender = (sender || socket.data.username || '').trim();
      const cleanText = (text || '').trim();

      if (!cleanRoom || !cleanSender || !cleanText) return;

      try {
        const saved = await Message.create({
          roomId: cleanRoom,
          sender: cleanSender,
          text: cleanText,
        });

        io.to(cleanRoom).emit('receive_message', {
          _id: saved._id,
          roomId: saved.roomId,
          sender: saved.sender,
          text: saved.text,
          createdAt: saved.createdAt,
        });
      } catch (err) {
        console.error('Save message error:', err.message);
        socket.emit('chat_error', { message: 'Failed to save message.' });
      }
    });

    socket.on('typing', ({ roomId, username }) => {
      if (!roomId || !username) return;
      socket.to(roomId).emit('partner_typing', { username });
    });

    socket.on('stop_typing', ({ roomId }) => {
      if (!roomId) return;
      socket.to(roomId).emit('partner_stop_typing');
    });

    socket.on('leave_room', () => {
      leaveCurrentRoom(io, socket);
    });

    socket.on('disconnect', () => {
      leaveCurrentRoom(io, socket);
      console.log('Socket disconnected:', socket.id);
    });
  });
};

module.exports = { registerSocketHandlers };
