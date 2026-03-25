import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import { initSocket } from './socket.js';

const app = express();
const server = http.createServer(app);
const port = process.env.PORT || 3001;

const io = new Server(server, {
	cors: { origin: '*' },
});

initSocket(io);

server.listen(port, () => {
	console.log(`Server running on http://localhost:${port}`);
});
