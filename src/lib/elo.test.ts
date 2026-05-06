import { describe, it, expect } from 'vitest';
import { updateElo, seedElo } from './elo';

describe('updateElo', () => {
  it('rewards the winner and penalizes the loser symmetrically', () => {
    const a = 1200, b = 1200;
    const aNew = updateElo(a, b, 1);
    const bNew = updateElo(b, a, 0);
    expect(aNew).toBeGreaterThan(a);
    expect(bNew).toBeLessThan(b);
    expect(aNew - a).toBeCloseTo(a - bNew, 5);
  });

  it('matches duelo k=32 formula for equal ratings', () => {
    expect(updateElo(1200, 1200, 1)).toBeCloseTo(1216, 5);
    expect(updateElo(1200, 1200, 0)).toBeCloseTo(1184, 5);
  });

  it('gives a larger swing when an underdog wins', () => {
    const upset = updateElo(1000, 1400, 1) - 1000;
    const expected = updateElo(1200, 1200, 1) - 1200;
    expect(upset).toBeGreaterThan(expected);
  });
});

describe('seedElo', () => {
  it('maps the most popular name to 1400 and least to 1000', () => {
    expect(seedElo(1000, 10, 1000)).toBeCloseTo(1400, 5);
    expect(seedElo(10, 10, 1000)).toBeCloseTo(1000, 5);
  });

  it('is monotonic in count', () => {
    const a = seedElo(100, 10, 10000);
    const b = seedElo(1000, 10, 10000);
    expect(b).toBeGreaterThan(a);
  });

  it('returns 1200 when min equals max', () => {
    expect(seedElo(500, 500, 500)).toBe(1200);
  });
});
