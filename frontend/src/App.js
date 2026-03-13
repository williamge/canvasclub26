import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useRef, useCallback } from 'react';
import { socket } from './socket.js';
import { RoomGate } from './components/RoomGate.js';
import { Canvas } from './components/Canvas.js';
import { Toolbar } from './components/Toolbar.js';
import { Presence } from './components/Presence.js';
import { exportPng } from './utils/exportPng.js';
import { exportJson } from './utils/exportJson.js';
export default function App() {
    const [room, setRoom] = useState(null);
    const [brushType, setBrushType] = useState('wobbly');
    const [color, setColor] = useState('#7c3aed');
    const undoFnRef = useRef(null);
    const registerUndo = useCallback((fn) => {
        undoFnRef.current = fn;
    }, []);
    function handleClear() {
        if (room)
            socket.emit('clear_canvas', { roomId: room.id });
    }
    function handleExportPng() {
        // find the persist canvas — it's the first canvas in the drawing container
        const canvas = document.querySelector('canvas');
        if (canvas)
            exportPng(canvas);
    }
    if (!room) {
        return _jsx(RoomGate, { onJoin: setRoom });
    }
    return (_jsxs("div", { style: { display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }, children: [_jsx(Presence, { room: room }), _jsx(Toolbar, { brushType: brushType, color: color, onBrushChange: setBrushType, onColorChange: setColor, onUndo: () => undoFnRef.current?.(), onClear: handleClear, onExportPng: handleExportPng, onExportJson: () => exportJson(room.id) }), _jsx("div", { style: { flex: 1, overflow: 'auto', background: '#111' }, children: _jsx(Canvas, { roomId: room.id, brushType: brushType, color: color, onStrokesChange: () => { }, onUndoRegister: registerUndo }) })] }));
}
