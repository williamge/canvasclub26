import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
export function Presence({ room }) {
    return (_jsxs("div", { style: { padding: '0.25rem 1rem', background: '#0f0f23', color: '#888', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }, children: [_jsxs("span", { children: ["\uD83D\uDCCD ", room.name] }), _jsx("span", { style: { letterSpacing: '0.1em', fontFamily: 'monospace' }, children: room.code })] }));
}
