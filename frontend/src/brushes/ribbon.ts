import type { Point } from '../types.js';

const MIN_WIDTH = 1;
const MAX_WIDTH = 20;
const SPEED_SCALE = 0.15;

export function renderRibbon(
  ctx: CanvasRenderingContext2D,
  points: Point[],
  color: string
) {
  if (points.length < 2) return;
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';

  for (let i = 1; i < points.length; i++) {
    const dx = points[i].x - points[i - 1].x;
    const dy = points[i].y - points[i - 1].y;
    const speed = Math.sqrt(dx * dx + dy * dy);
    // fast = thin, slow = thick
    const width = Math.max(MIN_WIDTH, MAX_WIDTH - speed * SPEED_SCALE);
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(points[i - 1].x, points[i - 1].y);
    ctx.lineTo(points[i].x, points[i].y);
    ctx.stroke();
  }
}
