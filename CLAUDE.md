# CanvasClub — Claude Code Pickup Guide

## What this is

A whimsical room-based collaborative drawing app. Multiple users join a shared canvas via a room code and draw simultaneously with weird brushes. Canvases persist so users can return and keep drawing.

## Status

**Not started.** This session only produced planning artifacts. No code has been written yet.

## How to start

1. Read the implementation plan: `docs/superpowers/plans/2026-03-13-canvasclub.md`
2. Read the design spec: `docs/superpowers/specs/2026-03-13-collaborative-drawing-design.md`
3. Execute the plan top-to-bottom, chunk by chunk, using `superpowers:subagent-driven-development` if subagents are available, otherwise `superpowers:executing-plans`

The plan is complete and self-contained — every file, every dependency, every command, and every code snippet is spelled out. Follow it exactly.

## Monorepo structure (to be created)

```
canvasclub/
  backend/     Node.js + Express + Socket.io + Drizzle ORM + SQLite
  frontend/    React + Canvas API + Vite
```

## Key decisions already made

- **npm workspaces** for monorepo (root `package.json` declares `"workspaces": ["backend","frontend"]`)
- **Vite** builds frontend into `backend/public/` so a single Railway process serves everything
- **SQLite** via `better-sqlite3` + Drizzle ORM; swap to Postgres by changing `DATABASE_URL`
- **Two-layer canvas**: persistent `<canvas>` for committed strokes + overlay `<canvas>` for live previews
- **5 brushes**: wobbly, spray, gravity, echo, ribbon — each is a pure `render(ctx, points, color)` function
- Backend port: `3001` (dev). Frontend dev server: `5173` with proxy to backend.

## Dev commands (once scaffold is in place)

```bash
npm install          # from repo root
npm run dev          # starts both backend + frontend concurrently
npm run build        # builds frontend into backend/public/
npm run start        # serves everything on PORT (production)
npm run test -w backend   # run backend tests
```

## Deployment target

Railway — single service, SQLite file persistence, `railway.json` config is in the plan.
