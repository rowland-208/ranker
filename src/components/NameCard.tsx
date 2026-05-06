import './NameCard.css';

type Props = {
  name: string;
  position: 'top' | 'bottom';
  onSelect: () => void;
};

export function NameCard({ name, position, onSelect }: Props) {
  return (
    <button className={`name-card name-card--${position}`} onClick={onSelect}>
      <span className="name-card__name">{name}</span>
    </button>
  );
}
