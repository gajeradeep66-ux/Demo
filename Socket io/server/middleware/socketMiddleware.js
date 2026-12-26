// Socket.IO middleware: runs once before a socket connection is accepted
const socketLogger = (socket, next) => {
  socket.data.connectedAt = new Date().toISOString();
  console.log('Socket handshake:', socket.id, 'from', socket.handshake.address);
  next();
};

module.exports = { socketLogger };
