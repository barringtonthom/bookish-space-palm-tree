import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { formatShort } from '../utils/date';

export interface SeriesDef {
  dataKey: string;
  name: string;
  color: string;
  yAxisId?: 'left' | 'right';
}

interface Props {
  data: Array<Record<string, number | string>>;
  xKey?: string;
  series: SeriesDef[];
  height?: number;
  rightAxis?: boolean;
  showLegend?: boolean;
}

export default function TrendChart({
  data,
  xKey = 'date',
  series,
  height = 180,
  rightAxis = false,
  showLegend = true
}: Props) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis
          dataKey={xKey}
          stroke="var(--muted)"
          tick={{ fontSize: 11 }}
          tickFormatter={(v) => (typeof v === 'string' && v.length === 10 ? formatShort(v) : String(v))}
        />
        <YAxis
          yAxisId="left"
          stroke="var(--muted)"
          tick={{ fontSize: 11 }}
          width={36}
        />
        {rightAxis && (
          <YAxis
            yAxisId="right"
            orientation="right"
            stroke="var(--muted)"
            tick={{ fontSize: 11 }}
            width={36}
          />
        )}
        <Tooltip
          contentStyle={{
            background: 'var(--panel)',
            border: '1px solid var(--border)',
            color: 'var(--text)',
            fontSize: 12
          }}
          labelFormatter={(v) =>
            typeof v === 'string' && v.length === 10 ? formatShort(v) : String(v)
          }
        />
        {showLegend && (
          <Legend wrapperStyle={{ fontSize: 11, color: 'var(--muted)' }} iconSize={8} />
        )}
        {series.map((s) => (
          <Line
            key={s.dataKey}
            yAxisId={s.yAxisId ?? 'left'}
            type="monotone"
            dataKey={s.dataKey}
            name={s.name}
            stroke={s.color}
            strokeWidth={2}
            dot={{ r: 3, fill: s.color, strokeWidth: 0 }}
            activeDot={{ r: 5 }}
            connectNulls
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
