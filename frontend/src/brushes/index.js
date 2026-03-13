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
const BRUSHES = {
    wobbly: renderWobbly,
    spray: renderSpray,
    gravity: renderGravity,
    echo: renderEcho,
    ribbon: renderRibbon,
};
export function getBrush(type) {
    return BRUSHES[type];
}
