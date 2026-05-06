import { useState } from 'react';
import { useRatings } from './hooks/useRatings';
import { GenderToggle } from './components/GenderToggle';
import { DuelView } from './components/DuelView';
import { Leaderboard } from './components/Leaderboard';
import './App.css';

type View = 'duel' | 'leaderboard';

export default function App() {
  const [view, setView] = useState<View>('duel');
  const { gender, setGender, top, bottom, applyResult, resetCurrentGender, storeSnapshot } = useRatings();

  const onPickTop = () => top && bottom && applyResult(top, bottom);
  const onPickBottom = () => top && bottom && applyResult(bottom, top);

  return (
    <div className="app">
      <header className="app__header">
        <h1>Baby Name Ranker</h1>
        <div className="app__controls">
          <GenderToggle value={gender} onChange={setGender} />
          <button className="app__list-btn" onClick={() => setView(view === 'duel' ? 'leaderboard' : 'duel')}>
            {view === 'duel' ? '☰ List' : 'Back'}
          </button>
        </div>
      </header>
      <main className="app__main">
        {view === 'duel' ? (
          top && bottom ? (
            <DuelView top={top} bottom={bottom} onPickTop={onPickTop} onPickBottom={onPickBottom} />
          ) : (
            <p style={{ textAlign: 'center', padding: '2rem' }}>Loading…</p>
          )
        ) : (
          <Leaderboard store={storeSnapshot} onReset={resetCurrentGender} onClose={() => setView('duel')} />
        )}
      </main>
    </div>
  );
}
