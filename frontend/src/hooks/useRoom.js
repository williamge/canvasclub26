import { useState, useEffect } from 'react';
import { socket } from '../socket.js';
export function useRoom(roomId) {
    const [strokes, setStrokes] = useState([]);
    const [peers, setPeers] = useState(new Map());
    useEffect(() => {
        socket.on('room_history', ({ strokes: history }) => {
            setStrokes(history);
        });
        socket.on('stroke_committed', ({ stroke }) => {
            setStrokes((prev) => [...prev, stroke]);
        });
        socket.on('stroke_removed', ({ strokeId }) => {
            setStrokes((prev) => prev.filter((s) => s.id !== strokeId));
        });
        socket.on('canvas_cleared', () => {
            setStrokes([]);
        });
        socket.on('peer_joined', ({ userId, color }) => {
            setPeers((prev) => new Map(prev).set(userId, { userId, color }));
        });
        socket.on('peer_left', ({ userId }) => {
            setPeers((prev) => {
                const next = new Map(prev);
                next.delete(userId);
                return next;
            });
        });
        socket.on('cursor_update', ({ userId, x, y, color }) => {
            setPeers((prev) => new Map(prev).set(userId, { userId, color, x, y }));
        });
        return () => {
            socket.off('room_history');
            socket.off('stroke_committed');
            socket.off('stroke_removed');
            socket.off('canvas_cleared');
            socket.off('peer_joined');
            socket.off('peer_left');
            socket.off('cursor_update');
        };
    }, [roomId]);
    return { strokes, setStrokes, peers };
}
