import { Router } from 'express';
import { eq } from 'drizzle-orm';
import { ulid } from 'ulid';
import { db } from '../db/client.js';
import { rooms } from '../db/schema.js';
import { generateRoomCode } from '../lib/roomCode.js';

const router = Router();

router.post('/', async (req, res) => {
  const { name } = req.body as { name?: string };
  if (!name?.trim()) {
    res.status(400).json({ error: 'name is required' });
    return;
  }
  const room = {
    id: ulid(),
    code: generateRoomCode(),
    name: name.trim(),
    createdAt: Date.now(),
  };
  await db.insert(rooms).values(room);
  res.status(201).json(room);
});

router.get('/:code', async (req, res) => {
  const [room] = await db
    .select()
    .from(rooms)
    .where(eq(rooms.code, req.params.code));
  if (!room) {
    res.status(404).json({ error: 'room not found' });
    return;
  }
  res.json(room);
});

export default router;
