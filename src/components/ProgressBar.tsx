interface Props {
  value: number; // 0..1
}

export default function ProgressBar({ value }: Props) {
  const pct = Math.max(0, Math.min(1, value));
  return (
    <div className="bar" role="progressbar" aria-valuenow={Math.round(pct * 100)} aria-valuemin={0} aria-valuemax={100}>
      <span style={{ width: `${pct * 100}%` }} />
    </div>
  );
}
