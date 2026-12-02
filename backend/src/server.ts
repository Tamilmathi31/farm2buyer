import http from 'http';
import { Server } from 'socket.io';
import app from './app';
import config from './config';
import { setupSocketServer } from './socket/chat.socket';

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// Initialize real-time chat & WebRTC audio calling signaling
setupSocketServer(io);

const PORT = config.port;

server.listen(PORT, () => {
  console.log(`🚀 Farm2Buyer Backend Server running on http://localhost:${PORT}`);
  console.log(`📡 Health Check URL: http://localhost:${PORT}/api/health`);
});

export { app, server, io };
