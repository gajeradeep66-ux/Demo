# MERN Login Page (Mini Project 1)

Simple login & registration app built with MongoDB, Express, React (Vite), and Node.js.

## Folder Structure
```text
mern-login-page/
  server/
    config/db.js
    controllers/authController.js
    middleware/
      authMiddleware.js
      errorMiddleware.js
    models/User.js
    routes/authRoutes.js
    server.js
  client/
    src/
      components/
        AlertMessage.jsx
        AuthForm.jsx
        AuthTabs.jsx
        DashboardCard.jsx
      App.jsx
      index.css
      main.jsx
```

## Ports
- Server: `http://localhost:5000`
- Client: `http://localhost:5173`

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

4. Open `http://localhost:5173` in your browser.
