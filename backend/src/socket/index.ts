import type { Server } from 'socket.io';
import { eq, and } from 'drizzle-orm';
import { ulid } from 'ulid';
import { db } from '../db/client.js';
import { strokes } from '../db/schema.js';
import type {
  ServerToClientEvents,
  ClientToServerEvents,
  SocketData,
  Point,
  BrushType,
} from './events.js';

const PRESENCE_COLORS = [
  '#ef4444', '#f97316', '#eab308', '#22c55e',
  '#3b82f6', '#a855f7', '#ec4899', '#14b8a6',
];

let colorIndex = 0;
function nextColor() {
  return PRESENCE_COLORS[colorIndex++ % PRESENCE_COLORS.length];
}

export function registerSocketHandlers(
  io: Server<ClientToServerEvents, ServerToClientEvents, Record<string, never>, SocketData>
) {
  io.on('connection', (socket) => {
    socket.data.userId = ulid();
    socket.data.color = nextColor();

    socket.on('join_room', async ({ roomId }) => {
      socket.data.roomId = roomId;
      await socket.join(roomId);

      // send full history to the joining client
      const rows = await db
        .select()
        .from(strokes)
        .where(eq(strokes.roomId, roomId))
        .orderBy(strokes.createdAt);

      socket.emit('room_history', {
        strokes: rows.map((s) => ({
          ...s,
          brushType: s.brushType as BrushType,
          points: JSON.parse(s.points) as Point[],
        })),
      });

      // announce to others
      socket.to(roomId).emit('peer_joined', {
        userId: socket.data.userId,
        color: socket.data.color,
      });
    });

    socket.on('leave_room', ({ roomId }) => {
      socket.leave(roomId);
      socket.to(roomId).emit('peer_left', { userId: socket.data.userId });
    });

    socket.on('live_stroke', ({ roomId, brushType, color, points }) => {
      socket.to(roomId).emit('stroke_live', {
        senderId: socket.data.userId,
        brushType,
        color,
        points,
      });
    });

    socket.on('commit_stroke', async ({ roomId, brushType, color, points }) => {
      const stroke = {
        id: ulid(),
        roomId,
        brushType,
        color,
        points: JSON.stringify(points),
        createdAt: Date.now(),
      };
      await db.insert(strokes).values(stroke);

      const emitted = { ...stroke, points };
      io.to(roomId).emit('stroke_committed', { stroke: emitted });
    });

    socket.on('cursor_move', ({ roomId, x, y }) => {
      socket.to(roomId).emit('cursor_update', {
        userId: socket.data.userId,
        x,
        y,
        color: socket.data.color,
      });
    });

    socket.on('undo_stroke', async ({ roomId, strokeId }) => {
      await db
        .delete(strokes)
        .where(and(eq(strokes.id, strokeId), eq(strokes.roomId, roomId)));
      io.to(roomId).emit('stroke_removed', { strokeId });
    });

    socket.on('clear_canvas', async ({ roomId }) => {
      await db.delete(strokes).where(eq(strokes.roomId, roomId));
      io.to(roomId).emit('canvas_cleared', { roomId });
    });

    socket.on('disconnect', () => {
      if (socket.data.roomId) {
        socket.to(socket.data.roomId).emit('peer_left', { userId: socket.data.userId });
      }
    });
  });
}
