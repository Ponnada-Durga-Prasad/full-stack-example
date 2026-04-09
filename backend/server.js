const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();

// Enable CORS for Express (optional but good practice)
app.use(
  cors({
    origin: ["http://localhost:5173"], // allow Vite frontend
    methods: ["GET", "POST"],
  }),
);

const server = http.createServer(app);

// Configure Socket.io with CORS
const io = new Server(server, {
  cors: {
    origin: ["http://localhost:5173"], // IMPORTANT: match your frontend port
    methods: ["GET", "POST"],
  },
});

// WebSocket connection
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  // Send welcome message
  socket.emit("welcome-message", "Hello from Server");

  // Optional: log disconnection
  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

// Basic route (optional)
app.get("/", (req, res) => {
  res.send("Socket.io Server is running");
});

// Start server
const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
