require('dotenv').config();
const http = require('http');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const { Server } = require('socket.io');
const connectDB = require('./config/db');
const messageRoutes = require('./routes/messageRoutes');
const { socketLogger } = require('./middleware/socketMiddleware');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
const { registerSocketHandlers } = require('./controllers/socketController');

const app = express();
const server = http.createServer(app);

const PORT = process.env.PORT || 5001;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5174';
const MONGO_URI =
  process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mern_chat_demo';

app.use(cors({ origin: CLIENT_URL }));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ ok: true, dbConnected: mongoose.connection.readyState === 1 });
});

app.use('/api/messages', messageRoutes);

app.use(notFound);
app.use(errorHandler);

const io = new Server(server, {
  cors: {
    origin: CLIENT_URL,
    methods: ['GET', 'POST'],
  },
});

io.use(socketLogger);
registerSocketHandlers(io);

connectDB(MONGO_URI)
  .then(() => {
    server.listen(PORT, () => {
      console.log(`Socket.IO chat server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
