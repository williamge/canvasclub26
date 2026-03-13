import { describe, it, expect } from 'vitest';
import { rooms, strokes } from './schema.js';

describe('schema', () => {
  it('rooms table has expected columns', () => {
    const cols = Object.keys(rooms);
    expect(cols).toContain('id');
    expect(cols).toContain('code');
    expect(cols).toContain('name');
    expect(cols).toContain('createdAt');
  });

  it('strokes table has expected columns', () => {
    const cols = Object.keys(strokes);
    expect(cols).toContain('id');
    expect(cols).toContain('roomId');
    expect(cols).toContain('brushType');
    expect(cols).toContain('color');
    expect(cols).toContain('points');
    expect(cols).toContain('createdAt');
  });
});
