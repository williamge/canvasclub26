import { useState, useRef, useCallback } from 'react';
import { socket } from './socket.js';
import { RoomGate } from './components/RoomGate.js';
import { Canvas } from './components/Canvas.js';
import { Toolbar } from './components/Toolbar.js';
import { Presence } from './components/Presence.js';
import { exportPng } from './utils/exportPng.js';
import { exportJson } from './utils/exportJson.js';
import type { Room, BrushType } from './types.js';

export default function App() {
  const [room, setRoom] = useState<Room | null>(null);
  const [brushType, setBrushType] = useState<BrushType>('wobbly');
  const [color, setColor] = useState('#7c3aed');
  const undoFnRef = useRef<(() => void) | null>(null);

  const registerUndo = useCallback((fn: () => void) => {
    undoFnRef.current = fn;
  }, []);

  function handleClear() {
    if (room) socket.emit('clear_canvas', { roomId: room.id });
  }

  function handleExportPng() {
    // find the persist canvas — it's the first canvas in the drawing container
    const canvas = document.querySelector('canvas') as HTMLCanvasElement;
    if (canvas) exportPng(canvas);
  }

  if (!room) {
    return <RoomGate onJoin={setRoom} />;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
      <Presence room={room} />
      <Toolbar
        brushType={brushType}
        color={color}
        onBrushChange={setBrushType}
        onColorChange={setColor}
        onUndo={() => undoFnRef.current?.()}
        onClear={handleClear}
        onExportPng={handleExportPng}
        onExportJson={() => exportJson(room.id)}
      />
      <div style={{ flex: 1, overflow: 'auto', background: '#111' }}>
        <Canvas
          roomId={room.id}
          brushType={brushType}
          color={color}
          onStrokesChange={() => {}}
          onUndoRegister={registerUndo}
        />
      </div>
    </div>
  );
}
