import type { Store } from '../lib/storage';
import { F as F_NAMES, M as M_NAMES } from '../data/names';
import './Leaderboard.css';

type Props = {
  store: Store;
  onReset: () => void;
  onClose: () => void;
};

export function Leaderboard({ store, onReset, onClose }: Props) {
  const g = store.gender;
  const ratings = store[g];
  const rows = Object.entries(ratings)
    .map(([name, r]) => ({ name, ...r }))
    .sort((a, b) => b.elo - a.elo);

  const exportJson = () => {
    const fmt = (table: Record<string, { elo: number; trials: number }>) =>
      Object.entries(table)
        .map(([name, r]) => ({ name, elo: r.elo, trials: r.trials }))
        .sort((a, b) => b.elo - a.elo);
    const payload = {
      exportedAt: new Date().toISOString(),
      F: fmt(store.F),
      M: fmt(store.M),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `baby-name-ratings-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const reset = () => {
    if (confirm(`Reset all ${g === 'F' ? 'girl' : 'boy'} ratings? This cannot be undone.`)) {
      onReset();
    }
  };

  const total = (g === 'F' ? F_NAMES : M_NAMES).length;

  return (
    <div className="leaderboard">
      <header>
        <button className="leaderboard__close" onClick={onClose} aria-label="Close">×</button>
        <h2>{g === 'F' ? 'Girl' : 'Boy'} names</h2>
        <p className="leaderboard__sub">{rows.length} of {total} rated</p>
      </header>

      {rows.length === 0 ? (
        <p className="leaderboard__empty">No ratings yet — go duel some names.</p>
      ) : (
        <ol className="leaderboard__list">
          {rows.map((row, i) => (
            <li key={row.name}>
              <span className="rank">{i + 1}</span>
              <span className="name">{row.name}</span>
              <span className="elo">{Math.round(row.elo)}</span>
              <span className="trials">{row.trials}×</span>
            </li>
          ))}
        </ol>
      )}

      <footer>
        <button onClick={exportJson}>Export JSON</button>
        <button className="danger" onClick={reset}>Reset {g === 'F' ? 'girls' : 'boys'}</button>
      </footer>
    </div>
  );
}
