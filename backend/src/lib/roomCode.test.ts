import { describe, it, expect } from 'vitest';
import { generateRoomCode } from './roomCode.js';

describe('generateRoomCode', () => {
  it('returns a 6-character uppercase string', () => {
    const code = generateRoomCode();
    expect(code).toHaveLength(6);
    expect(code).toMatch(/^[A-Z0-9]{6}$/);
  });

  it('generates unique codes', () => {
    const codes = new Set(Array.from({ length: 100 }, () => generateRoomCode()));
    expect(codes.size).toBeGreaterThan(95);
  });
});
