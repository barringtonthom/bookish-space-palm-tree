import type { ReactNode } from 'react';

interface Props {
  value: ReactNode;
  label: string;
  hint?: ReactNode;
}

export default function Stat({ value, label, hint }: Props) {
  return (
    <div className="stat-tile">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      {hint ? <div className="tiny muted" style={{ marginTop: 6 }}>{hint}</div> : null}
    </div>
  );
}
