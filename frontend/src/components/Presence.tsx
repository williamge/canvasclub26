import type { Room } from '../types.js';

interface Props {
  room: Room;
}

export function Presence({ room }: Props) {
  return (
    <div style={{ padding: '0.25rem 1rem', background: '#0f0f23', color: '#888', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <span>📍 {room.name}</span>
      <span style={{ letterSpacing: '0.1em', fontFamily: 'monospace' }}>{room.code}</span>
    </div>
  );
}
