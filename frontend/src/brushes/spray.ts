import type { Point } from '../types.js';

const DOTS_PER_POINT = 12;
const RADIUS = 20;

export function renderSpray(
  ctx: CanvasRenderingContext2D,
  points: Point[],
  color: string
) {
  ctx.fillStyle = color;
  for (const { x, y } of points) {
    for (let i = 0; i < DOTS_PER_POINT; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = Math.random() * RADIUS;
      ctx.beginPath();
      ctx.arc(
        x + Math.cos(angle) * r,
        y + Math.sin(angle) * r,
        1.5,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  }
}
