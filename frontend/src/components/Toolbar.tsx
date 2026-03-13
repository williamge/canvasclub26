import type { BrushType } from '../types.js';

const BRUSHES: { type: BrushType; label: string; description: string }[] = [
  { type: 'wobbly', label: '〜 Wobbly', description: 'jittery line' },
  { type: 'spray', label: '· Spray', description: 'scatter dots' },
  { type: 'gravity', label: '↓ Gravity', description: 'drifts down' },
  { type: 'echo', label: '◎ Echo', description: 'faded ghost' },
  { type: 'ribbon', label: '⌇ Ribbon', description: 'speed width' },
];

interface Props {
  brushType: BrushType;
  color: string;
  onBrushChange: (b: BrushType) => void;
  onColorChange: (c: string) => void;
  onUndo: () => void;
  onClear: () => void;
  onExportPng: () => void;
  onExportJson: () => void;
}

export function Toolbar({
  brushType, color,
  onBrushChange, onColorChange,
  onUndo, onClear, onExportPng, onExportJson,
}: Props) {
  const btn = (onClick: () => void, label: string, title?: string) => (
    <button
      onClick={onClick}
      title={title}
      style={{
        padding: '0.4rem 0.8rem', borderRadius: 6, border: '1px solid #444',
        background: '#1e1e3a', color: '#eee', cursor: 'pointer', fontSize: '0.85rem',
      }}
    >
      {label}
    </button>
  );

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '0.5rem',
      padding: '0.5rem 1rem', background: '#0f0f23', flexWrap: 'wrap',
    }}>
      {BRUSHES.map(({ type, label, description }) => (
        <button
          key={type}
          onClick={() => onBrushChange(type)}
          title={description}
          style={{
            padding: '0.4rem 0.75rem', borderRadius: 6, border: '2px solid',
            borderColor: brushType === type ? '#7c3aed' : '#444',
            background: brushType === type ? '#2d1b69' : '#1e1e3a',
            color: '#eee', cursor: 'pointer', fontSize: '0.85rem',
          }}
        >
          {label}
        </button>
      ))}
      <input
        type="color"
        value={color}
        onChange={(e) => onColorChange(e.target.value)}
        style={{ width: 36, height: 36, border: 'none', borderRadius: 6, cursor: 'pointer', background: 'none' }}
        title="color"
      />
      {btn(onUndo, '↩ Undo')}
      {btn(onClear, '🗑 Clear')}
      {btn(onExportPng, '⬇ PNG', 'export as PNG')}
      {btn(onExportJson, '⬇ JSON', 'export stroke history')}
    </div>
  );
}
