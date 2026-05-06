import { useEffect } from 'react';
import { NameCard } from './NameCard';
import './DuelView.css';

type Props = {
  top: string;
  bottom: string;
  onPickTop: () => void;
  onPickBottom: () => void;
};

export function DuelView({ top, bottom, onPickTop, onPickBottom }: Props) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') onPickTop();
      else if (e.key === 'ArrowRight') onPickBottom();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onPickTop, onPickBottom]);

  return (
    <div className="duel">
      <NameCard name={top} position="top" onSelect={onPickTop} />
      <NameCard name={bottom} position="bottom" onSelect={onPickBottom} />
      <p className="duel__hint">Swipe left for top · right for bottom · or tap a card</p>
    </div>
  );
}
