import { describe, it, expect } from 'vitest';
import { F, M } from './names';

describe('names data', () => {
  it('has female and male pools', () => {
    expect(F.length).toBeGreaterThan(10000);
    expect(M.length).toBeGreaterThan(10000);
  });

  it('is sorted by count descending', () => {
    for (let i = 1; i < Math.min(100, F.length); i++) {
      expect(F[i].count).toBeLessThanOrEqual(F[i - 1].count);
    }
  });
});
