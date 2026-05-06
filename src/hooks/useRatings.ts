import { useCallback, useEffect, useMemo, useState } from 'react';
import { F as F_NAMES, M as M_NAMES, type NameRow } from '../data/names';
import { loadStore, saveStore, type Sex, type Store, type Rating } from '../lib/storage';
import { pickPair } from '../lib/pairing';
import { updateElo, seedElo } from '../lib/elo';

const POOLS: Record<Sex, NameRow[]> = { F: F_NAMES, M: M_NAMES };

function poolBounds(pool: NameRow[]) {
  let min = Infinity, max = -Infinity;
  for (const n of pool) {
    if (n.count < min) min = n.count;
    if (n.count > max) max = n.count;
  }
  return { min, max };
}

export function useRatings() {
  const [store, setStore] = useState<Store>(() => loadStore());
  const [pair, setPair] = useState<[string, string] | null>(null);
  const [topIsFirst, setTopIsFirst] = useState<boolean>(true);

  const pool = POOLS[store.gender];
  const ratings = store[store.gender];
  const bounds = useMemo(() => poolBounds(pool), [pool]);

  const drawPair = useCallback(() => {
    const [a, b] = pickPair(pool, ratings);
    setPair([a, b]);
    setTopIsFirst(Math.random() < 0.5);
  }, [pool, ratings]);

  useEffect(() => {
    drawPair();
    // intentionally only on gender change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [store.gender]);

  useEffect(() => {
    saveStore(store);
  }, [store]);

  const ensureRating = (g: Sex, name: string, table: Record<string, Rating>): Rating => {
    if (table[name]) return table[name];
    const row = POOLS[g].find((r) => r.name === name);
    const elo = row ? seedElo(row.count, bounds.min, bounds.max) : 1200;
    return { elo, trials: 0 };
  };

  const applyResult = useCallback(
    (winner: string, loser: string) => {
      setStore((prev) => {
        const g = prev.gender;
        const table = { ...prev[g] };
        const w = ensureRating(g, winner, table);
        const l = ensureRating(g, loser, table);
        table[winner] = { elo: updateElo(w.elo, l.elo, 1), trials: w.trials + 1 };
        table[loser] = { elo: updateElo(l.elo, w.elo, 0), trials: l.trials + 1 };
        return { ...prev, [g]: table };
      });
      queueMicrotask(() => drawPair());
    },
    [drawPair, bounds],
  );

  const setGender = useCallback((g: Sex) => {
    setStore((prev) => ({ ...prev, gender: g }));
  }, []);

  const resetCurrentGender = useCallback(() => {
    setStore((prev) => ({ ...prev, [prev.gender]: {} }));
    queueMicrotask(() => drawPair());
  }, [drawPair]);

  const top = pair ? (topIsFirst ? pair[0] : pair[1]) : null;
  const bottom = pair ? (topIsFirst ? pair[1] : pair[0]) : null;

  return {
    gender: store.gender,
    setGender,
    top,
    bottom,
    ratings,
    applyResult,
    resetCurrentGender,
    storeSnapshot: store,
  };
}
