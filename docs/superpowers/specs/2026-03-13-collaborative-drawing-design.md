# Collaborative Drawing App — Design Spec

## Context

A whimsical, room-based collaborative drawing tool. Multiple users join a shared canvas via a room code and draw simultaneously with weird, unpredictable brushes. Canvases persist so users can return and keep drawing. No AI involvement — the personality comes from the tool's behavior and brushes.

---

## Architecture

```
frontend/          (React)
backend/           (Node.js + Express + Socket.io + Drizzle ORM)
```

Single monorepo. Backend serves the API and WebSocket server. Frontend is a React app (can be served statically from the same Railway deployment or via Vercel).

```
Frontend (React)           Backend (Node.js)
──────────────────         ──────────────────
Canvas (Canvas API) ←──→  Socket.io server
Room UI                    Express REST API
Brush selector             Drizzle ORM
Export (PNG / JSON)        └─ SQLite (→ Postgres later via DATABASE_URL)
```

---

## Data Model (Drizzle ORM)

```ts
// rooms
id          string (ulid)
code        string (short join code, unique)
name        string
created_at  timestamp

// strokes
id          string (ulid)
room_id     string (FK → rooms.id)
brush_type  string
color       string
points      json  (array of {x, y, pressure?})
created_at  timestamp
```

---

## Frontend Components

```
App
├── RoomGate       — create a new room or join by code
├── Canvas         — main drawing surface (raw Canvas API, not React-rendered)
├── Toolbar        — brush picker, color picker, undo, clear, export
└── Presence       — shows who's in the room (colored cursors)
```

**Real-time sync:**
- `pointermove` → stream live preview of current stroke to others
- `pointerup` → emit completed stroke to server → server persists to DB + broadcasts to room
- On join: server sends full stroke history from DB so late joiners see existing canvas

---

## Brushes

| Brush | Behavior |
|---|---|
| **Wobbly** | Adds random jitter to each point |
| **Spray** | Scatters dots around cursor position |
| **Gravity** | Points drift downward as you draw |
| **Echo** | Draws a faded duplicate offset from the stroke |
| **Ribbon** | Variable-width stroke reacting to drawing speed |

---

## Export

- **PNG** — `canvas.toDataURL('image/png')`, client-side download
- **JSON** — exports raw stroke history from DB (for reimport or archiving)

---

## Deployment

- **Backend**: Railway (Node.js, SQLite file persistence, free tier)
- **Frontend**: Served statically from the same Railway app (or Vercel later)
- **SQLite → Postgres pivot**: change `DATABASE_URL` env var, swap Drizzle adapter — no schema changes needed

---

## Tech Stack Summary

| Layer | Tech |
|---|---|
| Frontend | React, Canvas API |
| Real-time | Socket.io |
| Backend | Node.js, Express |
| ORM | Drizzle ORM |
| Database | SQLite (→ Postgres) |
| Deployment | Railway |
