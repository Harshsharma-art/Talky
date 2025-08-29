// backend/server.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const http = require('http');           // <-- needed for socket.io
const { Server } = require('socket.io'); // <-- import socket.io

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));

// Create HTTP server (instead of app.listen directly)
const server = http.createServer(app);

// Setup Socket.IO
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // frontend URL
    methods: ["GET", "POST"],
  },
});

// Socket.IO connection
io.on("connection", (socket) => {
  console.log("🔌 New user connected:", socket.id);

  socket.on("join_room", (roomId) => {
    console.log(`📢 User ${socket.id} joined room ${roomId}`);
    socket.join(roomId);
  });

  socket.on("send_message", (data) => {
    console.log("💬 Message received on server:", data);
    io.to(data.room).emit("receive_message", data);
  });

  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
  });
});


// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
