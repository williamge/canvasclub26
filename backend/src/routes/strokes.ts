import { Router } from 'express';
import { eq } from 'drizzle-orm';
import { db } from '../db/client.js';
import { strokes } from '../db/schema.js';
import type { Point } from '../socket/events.js';

const router = Router();

router.get('/:roomId/strokes', async (req, res) => {
  const rows = await db
    .select()
    .from(strokes)
    .where(eq(strokes.roomId, req.params.roomId))
    .orderBy(strokes.createdAt);

  const result = rows.map((s) => ({
    ...s,
    points: JSON.parse(s.points) as Point[],
  }));

  res.json({ strokes: result });
});

export default router;
