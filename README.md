# canvasclub

Weird brushes. Shared canvas. Good vibes.

## Dev setup

```bash
npm install
npm run dev      # starts backend (3001) + frontend (5173) concurrently
```

## Build + run production

```bash
npm run build    # builds frontend into backend/public/
npm run start    # serves everything from backend on PORT
```

## Deployment

Deploy to Railway. Set `DATABASE_URL` env var if you want Postgres instead of SQLite.

## Brushes

| Brush | Behavior |
|---|---|
| Wobbly | Random jitter on each point |
| Spray | Scatter dots around cursor |
| Gravity | Drift downward as you draw |
| Echo | Faded duplicate offset stroke |
| Ribbon | Width reacts to drawing speed |
