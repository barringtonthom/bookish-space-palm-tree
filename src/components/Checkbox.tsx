import type { ReactNode } from 'react';

interface Props {
  checked: boolean;
  onToggle: () => void;
  children: ReactNode;
}

export default function Checkbox({ checked, onToggle, children }: Props) {
  return (
    <label className={`check ${checked ? 'checked' : ''}`}>
      <input type="checkbox" checked={checked} onChange={onToggle} style={{ display: 'none' }} />
      <span className="check-box" aria-hidden>{checked ? '✓' : ''}</span>
      <span>{children}</span>
    </label>
  );
}
