import type { Sex } from '../lib/storage';
import './GenderToggle.css';

type Props = {
  value: Sex;
  onChange: (s: Sex) => void;
};

export function GenderToggle({ value, onChange }: Props) {
  return (
    <div className="gender-toggle" role="tablist">
      <button
        className={value === 'M' ? 'active' : ''}
        onClick={() => onChange('M')}
        role="tab"
        aria-selected={value === 'M'}
      >
        Boy
      </button>
      <button
        className={value === 'F' ? 'active' : ''}
        onClick={() => onChange('F')}
        role="tab"
        aria-selected={value === 'F'}
      >
        Girl
      </button>
    </div>
  );
}
