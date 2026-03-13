import type { Point } from '../types.js';

const GRAVITY = 3; // pixels per point drifted down

export function renderGravity(
  ctx: CanvasRenderingContext2D,
  points: Point[],
  color: string
) {
  if (points.length < 2) return;
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i++) {
    const drift = i * GRAVITY;
    ctx.lineTo(points[i].x, points[i].y + drift);
  }
  ctx.stroke();
}
