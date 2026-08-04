interface Props {
  value: number; // 0..1
  size?: number;
  thickness?: number;
  color?: string;
  trackColor?: string;
  label?: string; // override centered text
}

export default function Ring({
  value,
  size = 72,
  thickness = 6,
  color = 'var(--accent)',
  trackColor = 'var(--border)',
  label
}: Props) {
  const pct = Math.max(0, Math.min(1, value));
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke={trackColor} strokeWidth={thickness} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={thickness}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
        />
      </svg>
      <div className="ring-percent">{label ?? `${Math.round(pct * 100)}%`}</div>
    </div>
  );
}
