import { describe, it, expect } from 'vitest';
import { pickPair } from './pairing';
import type { NameRow } from '../data/names';

const names: NameRow[] = [
  { name: 'A', count: 1000 },
  { name: 'B', count: 500 },
  { name: 'C', count: 100 },
  { name: 'D', count: 50 },
];

describe('pickPair', () => {
  it('returns two distinct names', () => {
    const ratings = {};
    const rng = () => 0.5;
    const [a, b] = pickPair(names, ratings, rng);
    expect(a).not.toBe(b);
  });

  it('picks the lowest-trials name as item1', () => {
    const ratings = {
      A: { elo: 1200, trials: 10 },
      B: { elo: 1200, trials: 0 },
      C: { elo: 1200, trials: 5 },
      D: { elo: 1200, trials: 3 },
    };
    const [item1] = pickPair(names, ratings, () => 0.5);
    expect(item1).toBe('B');
  });

  it('breaks trial-count ties using popularity order', () => {
    const ratings = {};
    const [item1] = pickPair(names, ratings, () => 0.5);
    expect(item1).toBe('A');
  });

  it('biases item2 toward similar ELO', () => {
    const ratings = {
      A: { elo: 2000, trials: 0 },
      B: { elo: 1990, trials: 5 },
      C: { elo: 1000, trials: 5 },
      D: { elo: 1010, trials: 5 },
    };
    let bCount = 0;
    let total = 0;
    for (let i = 0; i < 1000; i++) {
      const [item1, item2] = pickPair(names, ratings, Math.random);
      if (item1 === 'A') {
        total++;
        if (item2 === 'B') bCount++;
      }
    }
    expect(total).toBeGreaterThan(900);
    expect(bCount / total).toBeGreaterThan(0.9);
  });

  it('throws when fewer than two names are available', () => {
    expect(() => pickPair([names[0]], {}, () => 0.5)).toThrow();
  });
});
