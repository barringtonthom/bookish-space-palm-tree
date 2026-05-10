import { useMemo, useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';
import Tabs from '../components/Tabs';
import Stat from '../components/Stat';
import TrendChart, { type SeriesDef } from '../components/TrendChart';

const TABS = [
  { id: 'weight', label: 'Weight' },
  { id: 'hr', label: 'Resting HR' },
  { id: 'bp', label: 'Blood Pressure' },
  { id: 'volume', label: 'Volume' }
];

const RANGES = [
  { id: '7', label: '7 days' },
  { id: '30', label: '30 days' },
  { id: '90', label: '90 days' }
];

export default function Stats() {
  const entries = useAppStore((s) => s.healthEntries);
  const days = useAppStore((s) => s.trainingDays);

  const [tab, setTab] = useState('weight');
  const [range, setRange] = useState('30');

  const sliced = useMemo(() => {
    const n = Number(range);
    return [...entries].sort((a, b) => a.date.localeCompare(b.date)).slice(-n);
  }, [entries, range]);

  const volumeSeries = useMemo(() => {
    return days.map((d) => ({
      date: `Day ${d.dayNumber}`,
      volume: d.exercises.reduce((acc, e) => {
        const w = e.weightLogged ?? e.weight ?? 0;
        const reps = Number(e.repsLogged ?? parseInt(e.repsTarget, 10)) || 0;
        return acc + w * reps * (e.setsTarget || 1);
      }, 0)
    }));
  }, [days]);

  const config: { data: any; series: SeriesDef[]; rightAxis?: boolean; xKey?: string } = (() => {
    if (tab === 'weight') {
      return {
        data: sliced.map((e) => ({ date: e.date, weight: e.weightLbs ?? null })),
        series: [{ dataKey: 'weight', name: 'Weight (lbs)', color: 'var(--accent)' }]
      };
    }
    if (tab === 'hr') {
      return {
        data: sliced.map((e) => ({ date: e.date, hr: e.restingHr ?? null })),
        series: [{ dataKey: 'hr', name: 'Resting HR (bpm)', color: 'var(--success)' }]
      };
    }
    if (tab === 'bp') {
      return {
        data: sliced.map((e) => ({ date: e.date, sys: e.systolic ?? null, dia: e.diastolic ?? null })),
        series: [
          { dataKey: 'sys', name: 'Systolic', color: 'var(--info)' },
          { dataKey: 'dia', name: 'Diastolic', color: 'var(--warn)' }
        ]
      };
    }
    return {
      data: volumeSeries,
      xKey: 'date',
      series: [{ dataKey: 'volume', name: 'Volume (lbs)', color: 'var(--accent)' }]
    };
  })();

  const summary = useMemo(() => {
    if (tab === 'weight') {
      const vals = sliced.map((e) => e.weightLbs).filter((v): v is number => typeof v === 'number');
      if (!vals.length) return null;
      const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
      const change = vals[vals.length - 1] - vals[0];
      return {
        avgLabel: 'Avg weight',
        avg: `${avg.toFixed(1)} lbs`,
        changeLabel: 'Change',
        change: `${change >= 0 ? '+' : ''}${change.toFixed(1)} lbs`,
        trend: change < 0 ? '↓ Decreasing' : change > 0 ? '↑ Increasing' : '→ Steady',
        trendColor: change < 0 ? 'var(--success)' : change > 0 ? 'var(--warn)' : 'var(--muted)'
      };
    }
    if (tab === 'hr') {
      const vals = sliced.map((e) => e.restingHr).filter((v): v is number => typeof v === 'number');
      if (!vals.length) return null;
      const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
      const change = vals[vals.length - 1] - vals[0];
      return {
        avgLabel: 'Avg HR',
        avg: `${avg.toFixed(0)} bpm`,
        changeLabel: 'Change',
        change: `${change >= 0 ? '+' : ''}${change} bpm`,
        trend: change < 0 ? '↓ Decreasing' : change > 0 ? '↑ Increasing' : '→ Steady',
        trendColor: change < 0 ? 'var(--success)' : 'var(--muted)'
      };
    }
    if (tab === 'bp') {
      const sys = sliced.map((e) => e.systolic).filter((v): v is number => typeof v === 'number');
      const dia = sliced.map((e) => e.diastolic).filter((v): v is number => typeof v === 'number');
      if (!sys.length) return null;
      const avgSys = sys.reduce((a, b) => a + b, 0) / sys.length;
      const avgDia = dia.length ? dia.reduce((a, b) => a + b, 0) / dia.length : 0;
      return {
        avgLabel: 'Avg BP',
        avg: `${avgSys.toFixed(0)}/${avgDia.toFixed(0)}`,
        changeLabel: 'Status',
        change: avgSys < 120 && avgDia < 80 ? 'Optimal' : 'Watch',
        trend: '→ Steady',
        trendColor: 'var(--muted)'
      };
    }
    const total = volumeSeries.reduce((a, b) => a + b.volume, 0);
    return {
      avgLabel: 'Total volume',
      avg: total.toLocaleString() + ' lbs',
      changeLabel: 'Per day',
      change: (total / Math.max(1, volumeSeries.length)).toLocaleString() + ' lbs',
      trend: '→',
      trendColor: 'var(--muted)'
    };
  }, [tab, sliced, volumeSeries]);

  return (
    <>
      <ScreenHeader title="STATS & CHARTS" />

      <Card>
        <Tabs tabs={TABS} activeId={tab} onChange={setTab} />

        <div className="between" style={{ marginBottom: 8 }}>
          <span className="card-title" style={{ margin: 0 }}>
            {TABS.find((t) => t.id === tab)?.label} trend
          </span>
          {tab !== 'volume' && (
            <select
              value={range}
              onChange={(e) => setRange(e.target.value)}
              style={{
                background: 'var(--panel-2)',
                border: '1px solid var(--border)',
                color: 'var(--text)',
                padding: '6px 8px',
                borderRadius: 4
              }}
            >
              {RANGES.map((r) => (
                <option key={r.id} value={r.id}>{r.label}</option>
              ))}
            </select>
          )}
        </div>

        <TrendChart
          data={config.data}
          xKey={config.xKey}
          series={config.series}
          rightAxis={config.rightAxis}
          height={220}
        />
      </Card>

      {summary && (
        <Card title="Summary">
          <div className="grid-3">
            <Stat value={summary.avg} label={summary.avgLabel} />
            <Stat value={summary.change} label={summary.changeLabel} />
            <Stat value={<span style={{ color: summary.trendColor }}>{summary.trend}</span>} label="Trend" />
          </div>
          <div className="row" style={{ justifyContent: 'center', marginTop: 14 }}>
            <button className="btn btn-ghost btn-sm">View All Stats</button>
          </div>
        </Card>
      )}
    </>
  );
}
