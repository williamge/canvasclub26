import { useEffect } from 'react';
import { socket } from '../socket.js';
export function useSocket(roomId) {
    useEffect(() => {
        socket.connect();
        socket.emit('join_room', { roomId });
        return () => {
            socket.emit('leave_room', { roomId });
            socket.disconnect();
        };
    }, [roomId]);
}
