import type { Point } from '../types.js';

const OFFSET_X = 12;
const OFFSET_Y = 8;
const ECHO_OPACITY = 0.3;

export function renderEcho(
  ctx: CanvasRenderingContext2D,
  points: Point[],
  color: string
) {
  if (points.length < 2) return;

  function drawPath(offsetX: number, offsetY: number, opacity: number) {
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(points[0].x + offsetX, points[0].y + offsetY);
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x + offsetX, points[i].y + offsetY);
    }
    ctx.stroke();
    ctx.restore();
  }

  drawPath(OFFSET_X, OFFSET_Y, ECHO_OPACITY);
  drawPath(0, 0, 1);
}
