import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { runMigrations } from './db/migrate.js';
import roomsRouter from './routes/rooms.js';
import strokesRouter from './routes/strokes.js';
import { registerSocketHandlers } from './socket/index.js';
import type { ServerToClientEvents, ClientToServerEvents, SocketData } from './socket/events.js';

runMigrations();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => res.json({ ok: true }));

app.use('/api/rooms', roomsRouter);
app.use('/api/rooms', strokesRouter);

const __dirname = dirname(fileURLToPath(import.meta.url));

// Serve built frontend
const publicDir = join(__dirname, '../public');
app.use(express.static(publicDir));

// SPA fallback
app.get('*', (_req, res) => {
  res.sendFile(join(publicDir, 'index.html'));
});

const httpServer = createServer(app);

const io = new Server<ClientToServerEvents, ServerToClientEvents, Record<string, never>, SocketData>(httpServer, {
  cors: { origin: '*' },
});

registerSocketHandlers(io);

const PORT = process.env.PORT ?? 3001;
httpServer.listen(PORT, () => {
  console.log(`[server] listening on http://localhost:${PORT}`);
});
