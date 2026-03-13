const JITTER = 6; // max pixel offset
export function renderWobbly(ctx, points, color) {
    if (points.length < 2)
        return;
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(points[0].x + jitter(), points[0].y + jitter());
    for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x + jitter(), points[i].y + jitter());
    }
    ctx.stroke();
}
function jitter() {
    return (Math.random() - 0.5) * JITTER * 2;
}
