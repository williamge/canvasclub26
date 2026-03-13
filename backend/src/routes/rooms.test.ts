import { describe, it, expect } from 'vitest';
import express from 'express';
import request from 'supertest';
import roomsRouter from './rooms.js';

const app = express();
app.use(express.json());
app.use('/api/rooms', roomsRouter);

describe('POST /api/rooms', () => {
  it('creates a room and returns id, code, name', async () => {
    const res = await request(app)
      .post('/api/rooms')
      .send({ name: 'Test Room' });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({
      name: 'Test Room',
    });
    expect(res.body.id).toBeDefined();
    expect(res.body.code).toMatch(/^[A-Z0-9]{6}$/);
  });

  it('returns 400 if name is missing', async () => {
    const res = await request(app).post('/api/rooms').send({});
    expect(res.status).toBe(400);
  });
});

describe('GET /api/rooms/:code', () => {
  it('returns 404 for unknown code', async () => {
    const res = await request(app).get('/api/rooms/XXXXXX');
    expect(res.status).toBe(404);
  });

  it('returns the room for a known code', async () => {
    const created = await request(app)
      .post('/api/rooms')
      .send({ name: 'Lookup Room' });
    const code = created.body.code;
    const res = await request(app).get(`/api/rooms/${code}`);
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('Lookup Room');
  });
});
