export type Rating = { elo: number; trials: number };
export type Sex = 'F' | 'M';
export type Store = {
  F: Record<string, Rating>;
  M: Record<string, Rating>;
  gender: Sex;
};

const KEY = 'ranker:v1';

export function emptyStore(): Store {
  return { F: {}, M: {}, gender: 'F' };
}

export function loadStore(): Store {
  const raw = localStorage.getItem(KEY);
  if (!raw) return emptyStore();
  try {
    const parsed = JSON.parse(raw);
    return {
      F: parsed.F ?? {},
      M: parsed.M ?? {},
      gender: parsed.gender === 'M' ? 'M' : 'F',
    };
  } catch {
    return emptyStore();
  }
}

export function saveStore(s: Store): void {
  localStorage.setItem(KEY, JSON.stringify(s));
}
