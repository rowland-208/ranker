const K = 32;

export function updateElo(self: number, opponent: number, score: 0 | 1): number {
  const expected = 1 / (1 + Math.pow(10, (opponent - self) / 400));
  return self + K * (score - expected);
}

export function seedElo(count: number, minCount: number, maxCount: number): number {
  if (minCount === maxCount) return 1200;
  const lo = Math.log10(minCount);
  const hi = Math.log10(maxCount);
  const t = (Math.log10(count) - lo) / (hi - lo);
  return 1000 + 400 * t;
}
