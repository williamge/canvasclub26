import { useState } from 'react';
import type { Room } from '../types.js';

interface Props {
  onJoin: (room: Room) => void;
}

export function RoomGate({ onJoin }: Props) {
  const [mode, setMode] = useState<'home' | 'create' | 'join'>('home');
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleCreate() {
    if (!name.trim()) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/rooms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim() }),
      });
      if (!res.ok) throw new Error('Failed to create room');
      const room: Room = await res.json();
      onJoin(room);
    } catch {
      setError('Could not create room. Is the server running?');
    } finally {
      setLoading(false);
    }
  }

  async function handleJoin() {
    const trimmed = code.trim().toUpperCase();
    if (trimmed.length !== 6) {
      setError('Enter a 6-character room code');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/rooms/${trimmed}`);
      if (res.status === 404) {
        setError('Room not found');
        return;
      }
      if (!res.ok) throw new Error('Server error');
      const room: Room = await res.json();
      onJoin(room);
    } catch {
      setError('Could not reach the server');
    } finally {
      setLoading(false);
    }
  }

  const styles = {
    container: {
      display: 'flex', flexDirection: 'column' as const, alignItems: 'center',
      justifyContent: 'center', minHeight: '100vh', gap: '1.5rem',
    },
    title: { fontSize: '3rem', fontWeight: 700, letterSpacing: '-0.05em' },
    subtitle: { color: '#888', fontSize: '1rem' },
    input: {
      padding: '0.75rem 1rem', borderRadius: '8px', border: '2px solid #333',
      background: '#16213e', color: '#eee', fontSize: '1rem', width: '280px',
    },
    btn: {
      padding: '0.75rem 2rem', borderRadius: '8px', border: 'none',
      background: '#7c3aed', color: '#fff', fontSize: '1rem',
      cursor: 'pointer', fontWeight: 600,
    },
    link: { color: '#7c3aed', cursor: 'pointer', background: 'none', border: 'none', fontSize: '0.9rem' },
    error: { color: '#ef4444', fontSize: '0.9rem' },
  };

  if (mode === 'home') {
    return (
      <div style={styles.container}>
        <h1 style={styles.title}>🎨 canvasclub</h1>
        <p style={styles.subtitle}>weird brushes, shared canvas, good vibes</p>
        <button style={styles.btn} onClick={() => setMode('create')}>Create a room</button>
        <button style={styles.link} onClick={() => setMode('join')}>Join with a code</button>
      </div>
    );
  }

  if (mode === 'create') {
    return (
      <div style={styles.container}>
        <h2>Name your room</h2>
        <input
          style={styles.input}
          placeholder="room name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
          autoFocus
        />
        <button style={styles.btn} onClick={handleCreate} disabled={loading}>
          {loading ? 'Creating...' : 'Create'}
        </button>
        {error && <p style={styles.error}>{error}</p>}
        <button style={styles.link} onClick={() => setMode('home')}>← back</button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2>Enter room code</h2>
      <input
        style={{ ...styles.input, textTransform: 'uppercase', letterSpacing: '0.2em', textAlign: 'center' }}
        placeholder="ABC123"
        value={code}
        onChange={(e) => setCode(e.target.value.toUpperCase())}
        onKeyDown={(e) => e.key === 'Enter' && handleJoin()}
        maxLength={6}
        autoFocus
      />
      <button style={styles.btn} onClick={handleJoin} disabled={loading}>
        {loading ? 'Joining...' : 'Join'}
      </button>
      {error && <p style={styles.error}>{error}</p>}
      <button style={styles.link} onClick={() => setMode('home')}>← back</button>
    </div>
  );
}
