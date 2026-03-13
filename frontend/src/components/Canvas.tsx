import { useRef, useEffect } from 'react';
import { useSocket } from '../hooks/useSocket.js';
import { useRoom } from '../hooks/useRoom.js';
import { useCanvas } from '../hooks/useCanvas.js';
import { getBrush } from '../brushes/index.js';
import { socket } from '../socket.js';
import type { Stroke, BrushType } from '../types.js';

interface Props {
  roomId: string;
  brushType: BrushType;
  color: string;
  onStrokesChange: (strokes: Stroke[]) => void;
  onUndoRegister: (fn: () => void) => void;
}

const CANVAS_W = 1400;
const CANVAS_H = 900;

export function Canvas({ roomId, brushType, color, onStrokesChange, onUndoRegister }: Props) {
  const persistRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLCanvasElement>(null);

  useSocket(roomId);
  const { strokes, setStrokes, peers } = useRoom(roomId);
  const { onPointerDown, onPointerMove, onPointerUp } = useCanvas({
    roomId, brushType, color, overlayRef,
  });

  // redraw persistent layer when strokes change
  useEffect(() => {
    const canvas = persistRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const stroke of strokes) {
      getBrush(stroke.brushType)(ctx, stroke.points, stroke.color);
    }
    onStrokesChange(strokes);
  }, [strokes, onStrokesChange]);

  // draw incoming live strokes from peers on overlay
  useEffect(() => {
    const canvas = overlayRef.current;
    if (!canvas) return;

    socket.on('stroke_live', ({ brushType: bt, color: c, points }) => {
      const ctx = canvas.getContext('2d')!;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      getBrush(bt)(ctx, points, c);
    });

    return () => { socket.off('stroke_live'); };
  }, []);

  // undo: remove last stroke belonging to us (we track via committed events; simplest: remove last in list)
  useEffect(() => {
    onUndoRegister(() => {
      setStrokes((prev) => {
        if (prev.length === 0) return prev;
        const last = prev[prev.length - 1];
        socket.emit('undo_stroke', { roomId, strokeId: last.id });
        return prev; // optimistic update handled by socket event
      });
    });
  }, [roomId, setStrokes, onUndoRegister]);

  const containerStyle: React.CSSProperties = {
    position: 'relative',
    display: 'inline-block',
    cursor: 'crosshair',
  };

  const canvasStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    background: '#ffffff',
  };

  return (
    <div style={containerStyle}>
      <canvas ref={persistRef} width={CANVAS_W} height={CANVAS_H} style={{ ...canvasStyle, background: '#ffffff' }} />
      <canvas
        ref={overlayRef}
        width={CANVAS_W}
        height={CANVAS_H}
        style={{ ...canvasStyle, background: 'transparent' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      />
      {/* peer cursors */}
      {Array.from(peers.values()).map((peer) =>
        peer.x !== undefined && peer.y !== undefined ? (
          <div
            key={peer.userId}
            style={{
              position: 'absolute',
              left: peer.x - 6,
              top: peer.y - 6,
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: peer.color,
              pointerEvents: 'none',
              transition: 'left 0.05s, top 0.05s',
            }}
          />
        ) : null
      )}
    </div>
  );
}
