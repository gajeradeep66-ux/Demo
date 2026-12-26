# MERN Socket.IO 2-Person Live Chat (Mini Project 2)

Real-time two-person chat app built with MongoDB, Express, React (Vite), Node.js, and Socket.IO.

## Folder Structure
```text
mern-socket-chat/
  server/
    config/db.js
    controllers/
      messageController.js
      socketController.js
    middleware/
      errorMiddleware.js
      socketMiddleware.js
      validateRoomMiddleware.js
    models/Message.js
    routes/messageRoutes.js
    server.js
  client/
    src/
      components/
        ChatHeader.jsx
        JoinRoomCard.jsx
        MessageBubble.jsx
        MessageInput.jsx
        MessageList.jsx
      App.jsx
      index.css
      main.jsx
```

## Ports
- Server: `http://localhost:5001`
- Client: `http://localhost:5174`

## How to Run

1. **Start MongoDB** locally on `127.0.0.1:27017`.

2. **Start Backend**
   ```powershell
   cd server
   npm install
   npm run dev
   ```

3. **Start Frontend** (in a new terminal)
   ```powershell
   cd client
   npm install
   npm run dev
   ```

4. Open `http://localhost:5174` in **2 browser tabs**, enter two different names with the same Room ID (e.g. `room-1`), and chat live.
