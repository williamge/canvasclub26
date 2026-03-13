import type { Point } from '../types.js';

export interface BrushRenderer {
  render(ctx: CanvasRenderingContext2D, points: Point[], color: string): void;
}

export { renderWobbly } from './wobbly.js';
export { renderSpray } from './spray.js';
export { renderGravity } from './gravity.js';
export { renderEcho } from './echo.js';
export { renderRibbon } from './ribbon.js';

import { renderWobbly } from './wobbly.js';
import { renderSpray } from './spray.js';
import { renderGravity } from './gravity.js';
import { renderEcho } from './echo.js';
import { renderRibbon } from './ribbon.js';
import type { BrushType } from '../types.js';

const BRUSHES: Record<BrushType, BrushRenderer['render']> = {
  wobbly: renderWobbly,
  spray: renderSpray,
  gravity: renderGravity,
  echo: renderEcho,
  ribbon: renderRibbon,
};

export function getBrush(type: BrushType): BrushRenderer['render'] {
  return BRUSHES[type];
}
