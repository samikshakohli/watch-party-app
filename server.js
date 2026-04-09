const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.static('public'));

io.on('connection', (socket) => {
    console.log('User connected');

    // JOIN ROOM
    socket.on('join room', (roomId) => {
        socket.join(roomId);
        console.log("User joined room:", roomId);
    });

    // CHAT
    socket.on('chat message', ({ roomId, msg }) => {
        io.to(roomId).emit('chat message', msg);
    });

    // PLAY
    socket.on('play', (roomId) => {
        socket.to(roomId).emit('play');
    });

    // PAUSE
    socket.on('pause', (roomId) => {
        socket.to(roomId).emit('pause');
    });

    // CHANGE VIDEO
    socket.on('change video', ({ roomId, videoId }) => {
        console.log("Video changed in room:", roomId, videoId);

        io.to(roomId).emit('change video', videoId);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected');
    });
});

// PORT FIX (IMPORTANT FOR RENDER)
const PORT = process.env.PORT || 3000;

http.listen(PORT, () => {
    console.log('Server running on port ' + PORT);
});