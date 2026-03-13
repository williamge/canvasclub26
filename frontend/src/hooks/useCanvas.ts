import { useRef, useCallback } from 'react';
import { socket } from '../socket.js';
import { getBrush } from '../brushes/index.js';
import type { BrushType, Point } from '../types.js';

interface Options {
  roomId: string;
  brushType: BrushType;
  color: string;
  overlayRef: React.RefObject<HTMLCanvasElement | null>;
}

export function useCanvas({ roomId, brushType, color, overlayRef }: Options) {
  const currentPoints = useRef<Point[]>([]);
  const isDrawing = useRef(false);
  const lastEmit = useRef(0);
  const THROTTLE_MS = 16; // ~60fps

  const clearOverlay = useCallback(() => {
    const canvas = overlayRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx?.clearRect(0, 0, canvas.width, canvas.height);
  }, [overlayRef]);

  const onPointerDown = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    isDrawing.current = true;
    currentPoints.current = [{ x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY }];
    (e.target as HTMLCanvasElement).setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing.current) return;

    const pt = { x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY };
    currentPoints.current.push(pt);

    // render live preview on overlay
    const canvas = overlayRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d')!;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      getBrush(brushType)(ctx, currentPoints.current, color);
    }

    // throttle live emit
    const now = Date.now();
    if (now - lastEmit.current > THROTTLE_MS) {
      socket.emit('live_stroke', { roomId, brushType, color, points: [...currentPoints.current] });
      lastEmit.current = now;
    }

    // throttle cursor emit
    socket.emit('cursor_move', { roomId, x: pt.x, y: pt.y });
  }, [roomId, brushType, color, overlayRef]);

  const onPointerUp = useCallback(() => {
    if (!isDrawing.current) return;
    isDrawing.current = false;
    clearOverlay();

    const points = currentPoints.current;
    if (points.length === 0) return;

    socket.emit('commit_stroke', { roomId, brushType, color, points });
    currentPoints.current = [];
  }, [roomId, brushType, color, clearOverlay]);

  return { onPointerDown, onPointerMove, onPointerUp };
}
