import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
export function RoomGate({ onJoin }) {
    const [mode, setMode] = useState('home');
    const [name, setName] = useState('');
    const [code, setCode] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    async function handleCreate() {
        if (!name.trim())
            return;
        setLoading(true);
        setError('');
        try {
            const res = await fetch('/api/rooms', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: name.trim() }),
            });
            if (!res.ok)
                throw new Error('Failed to create room');
            const room = await res.json();
            onJoin(room);
        }
        catch {
            setError('Could not create room. Is the server running?');
        }
        finally {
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
            if (!res.ok)
                throw new Error('Server error');
            const room = await res.json();
            onJoin(room);
        }
        catch {
            setError('Could not reach the server');
        }
        finally {
            setLoading(false);
        }
    }
    const styles = {
        container: {
            display: 'flex', flexDirection: 'column', alignItems: 'center',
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
        return (_jsxs("div", { style: styles.container, children: [_jsx("h1", { style: styles.title, children: "\uD83C\uDFA8 canvasclub" }), _jsx("p", { style: styles.subtitle, children: "weird brushes, shared canvas, good vibes" }), _jsx("button", { style: styles.btn, onClick: () => setMode('create'), children: "Create a room" }), _jsx("button", { style: styles.link, onClick: () => setMode('join'), children: "Join with a code" })] }));
    }
    if (mode === 'create') {
        return (_jsxs("div", { style: styles.container, children: [_jsx("h2", { children: "Name your room" }), _jsx("input", { style: styles.input, placeholder: "room name...", value: name, onChange: (e) => setName(e.target.value), onKeyDown: (e) => e.key === 'Enter' && handleCreate(), autoFocus: true }), _jsx("button", { style: styles.btn, onClick: handleCreate, disabled: loading, children: loading ? 'Creating...' : 'Create' }), error && _jsx("p", { style: styles.error, children: error }), _jsx("button", { style: styles.link, onClick: () => setMode('home'), children: "\u2190 back" })] }));
    }
    return (_jsxs("div", { style: styles.container, children: [_jsx("h2", { children: "Enter room code" }), _jsx("input", { style: { ...styles.input, textTransform: 'uppercase', letterSpacing: '0.2em', textAlign: 'center' }, placeholder: "ABC123", value: code, onChange: (e) => setCode(e.target.value.toUpperCase()), onKeyDown: (e) => e.key === 'Enter' && handleJoin(), maxLength: 6, autoFocus: true }), _jsx("button", { style: styles.btn, onClick: handleJoin, disabled: loading, children: loading ? 'Joining...' : 'Join' }), error && _jsx("p", { style: styles.error, children: error }), _jsx("button", { style: styles.link, onClick: () => setMode('home'), children: "\u2190 back" })] }));
}
