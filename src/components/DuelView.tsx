import { useEffect, useRef } from 'react';
import { NameCard } from './NameCard';
import './DuelView.css';

type Props = {
  top: string;
  bottom: string;
  onPickTop: () => void;
  onPickBottom: () => void;
};

const SWIPE_THRESHOLD = 50;

export function DuelView({ top, bottom, onPickTop, onPickBottom }: Props) {
  const startRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') onPickTop();
      else if (e.key === 'ArrowRight') onPickBottom();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onPickTop, onPickBottom]);

  const onPointerDown = (e: React.PointerEvent) => {
    startRef.current = { x: e.clientX, y: e.clientY };
  };

  const onPointerUp = (e: React.PointerEvent) => {
    const start = startRef.current;
    startRef.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) < SWIPE_THRESHOLD) return;
    if (Math.abs(dx) <= Math.abs(dy)) return;
    e.preventDefault();
    if (dx < 0) onPickTop();
    else onPickBottom();
  };

  return (
    <div
      className="duel"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      <NameCard name={top} position="top" onSelect={onPickTop} />
      <NameCard name={bottom} position="bottom" onSelect={onPickBottom} />
      <p className="duel__hint">Swipe left for top · right for bottom · or tap a card</p>
    </div>
  );
}
