import type { NameRow } from '../data/names';
import type { Rating } from './storage';
import { seedElo } from './elo';

function effectiveRating(
  row: NameRow,
  ratings: Record<string, Rating>,
  minCount: number,
  maxCount: number,
): { elo: number; trials: number } {
  const r = ratings[row.name];
  if (r) return r;
  return { elo: seedElo(row.count, minCount, maxCount), trials: 0 };
}

export function pickPair(
  names: NameRow[],
  ratings: Record<string, Rating>,
  rng: () => number = Math.random,
): [string, string] {
  if (names.length < 2) throw new Error('need at least 2 names');

  const counts = names.map((n) => n.count);
  const minCount = Math.min(...counts);
  const maxCount = Math.max(...counts);

  let i1 = 0;
  let i1Trials = effectiveRating(names[0], ratings, minCount, maxCount).trials;
  for (let i = 1; i < names.length; i++) {
    const t = effectiveRating(names[i], ratings, minCount, maxCount).trials;
    if (t < i1Trials) {
      i1 = i;
      i1Trials = t;
    }
  }

  const item1 = names[i1];
  const elo1 = effectiveRating(item1, ratings, minCount, maxCount).elo;

  let totalWeight = 0;
  const weights = new Array<number>(names.length);
  for (let i = 0; i < names.length; i++) {
    if (i === i1) {
      weights[i] = 0;
      continue;
    }
    const elo_i = effectiveRating(names[i], ratings, minCount, maxCount).elo;
    weights[i] = 1 / (1 + Math.abs(elo1 - elo_i));
    totalWeight += weights[i];
  }

  let r = rng() * totalWeight;
  let i2 = i1 === 0 ? 1 : 0;
  for (let i = 0; i < names.length; i++) {
    if (weights[i] === 0) continue;
    r -= weights[i];
    if (r <= 0) {
      i2 = i;
      break;
    }
  }

  return [item1.name, names[i2].name];
}
