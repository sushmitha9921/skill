// skillswap/chatServer.js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();

// Allow connections from your React frontend
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
}));

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"]
    }
});

// Real-Time Chat Engine
io.on('connection', (socket) => {
    console.log(`⚡ User connected to chat: ${socket.id}`);

    // 1. Skill Provider logs in and listens to their own room (William, Robert, Noor)
    socket.on('join_provider_room', (providerId) => {
        socket.join(providerId);
        console.log(`👨‍🏫 Provider [${providerId}] dashboard is active.`);
    });

    // 2. Learner sends a connection request / text to a provider
    socket.on('send_connection_request', (data) => {
        console.log(`📩 Chat request from ${data.learnerName} -> ${data.providerId}`);
        // Forwards the payload directly to the targeted provider
        io.to(data.providerId).emit('receive_connection_request', data);
    });

    socket.on('disconnect', () => {
        console.log('❌ User disconnected from chat');
    });
});

// Run this on a different port (e.g., 5001) so it never crashes your main server
const PORT = 5001;
server.listen(PORT, () => {
    console.log(`🚀 Fresh Chat Server is running safely on port ${PORT}`);
});