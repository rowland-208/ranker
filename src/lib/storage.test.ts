import { describe, it, expect, beforeEach } from 'vitest';
import { loadStore, saveStore, type Store } from './storage';

beforeEach(() => {
  localStorage.clear();
});

describe('storage', () => {
  it('returns an empty store when nothing is saved', () => {
    const s = loadStore();
    expect(s.F).toEqual({});
    expect(s.M).toEqual({});
    expect(s.gender).toBe('F');
  });

  it('round-trips through save+load', () => {
    const s: Store = {
      F: { Mary: { elo: 1234, trials: 5 } },
      M: { John: { elo: 1100, trials: 3 } },
      gender: 'M',
    };
    saveStore(s);
    expect(loadStore()).toEqual(s);
  });

  it('returns an empty store when stored data is corrupt', () => {
    localStorage.setItem('ranker:v1', '{not json');
    const s = loadStore();
    expect(s.F).toEqual({});
    expect(s.M).toEqual({});
  });
});
