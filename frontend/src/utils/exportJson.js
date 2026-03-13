export async function exportJson(roomId, filename = 'canvasclub.json') {
    const res = await fetch(`/api/rooms/${roomId}/strokes`);
    const { strokes } = await res.json();
    const blob = new Blob([JSON.stringify(strokes, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}
