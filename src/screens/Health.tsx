import { useMemo, useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';
import Stat from '../components/Stat';
import TrendChart from '../components/TrendChart';
import { formatLong, todayIso } from '../utils/date';

export default function Health() {
  const entries = useAppStore((s) => s.healthEntries);
  const addHealthEntry = useAppStore((s) => s.addHealthEntry);

  const [showForm, setShowForm] = useState(false);
  const [draft, setDraft] = useState({
    date: todayIso(),
    weightLbs: '' as string,
    restingHr: '' as string,
    systolic: '' as string,
    diastolic: '' as string
  });

  const recent = useMemo(() => {
    if (!entries.length) return null;
    const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date));
    return sorted[0];
  }, [entries]);

  const previous = useMemo(() => {
    if (entries.length < 2) return null;
    const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date));
    return sorted[1];
  }, [entries]);

  function delta(curr?: number, prev?: number): { text: string; tone: 'good' | 'bad' | 'neutral' } | null {
    if (curr == null || prev == null) return null;
    const d = curr - prev;
    if (Math.abs(d) < 0.05) return { text: 'no change', tone: 'neutral' };
    return {
      text: `${d > 0 ? '↑' : '↓'} ${Math.abs(d).toFixed(1)}`,
      tone: d > 0 ? 'bad' : 'good'
    };
  }

  function bpStatus(sys?: number, dia?: number): string {
    if (sys == null || dia == null) return '';
    if (sys < 120 && dia < 80) return 'Optimal';
    if (sys < 130 && dia < 80) return 'Elevated';
    if (sys < 140 || dia < 90) return 'Stage 1';
    return 'Stage 2';
  }

  return (
    <>
      <ScreenHeader title="HEALTH" />

      <Card
        title="Today's metrics"
        right={recent ? <span className="tiny muted">{formatLong(recent.date)}</span> : null}
      >
        <div className="grid-3">
          <Stat
            value={recent?.weightLbs?.toFixed(1) ?? '—'}
            label="Weight (lbs)"
            hint={(() => {
              const d = delta(recent?.weightLbs, previous?.weightLbs);
              if (!d) return null;
              return <span style={{ color: d.tone === 'good' ? 'var(--success)' : d.tone === 'bad' ? 'var(--warn)' : 'var(--muted)' }}>{d.text}</span>;
            })()}
          />
          <Stat
            value={recent?.restingHr ?? '—'}
            label="Resting HR (bpm)"
            hint={(() => {
              const d = delta(recent?.restingHr, previous?.restingHr);
              if (!d) return null;
              return <span style={{ color: d.tone === 'good' ? 'var(--success)' : d.tone === 'bad' ? 'var(--warn)' : 'var(--muted)' }}>{d.text}</span>;
            })()}
          />
          <Stat
            value={
              recent?.systolic && recent?.diastolic
                ? `${recent.systolic}/${recent.diastolic}`
                : '—'
            }
            label="Blood Pressure"
            hint={
              <span style={{ color: 'var(--success)' }}>
                {bpStatus(recent?.systolic, recent?.diastolic)}
              </span>
            }
          />
        </div>
      </Card>

      <Card title="History (7 days)">
        <TrendChart
          data={entries.slice(-7).map((e) => ({
            date: e.date,
            weight: e.weightLbs ?? null,
            hr: e.restingHr ?? null,
            sys: e.systolic ?? null
          })) as any}
          rightAxis
          series={[
            { dataKey: 'weight', name: 'Weight (lbs)', color: 'var(--accent)', yAxisId: 'left' },
            { dataKey: 'hr', name: 'Resting HR (bpm)', color: 'var(--success)', yAxisId: 'right' },
            { dataKey: 'sys', name: 'Systolic (mmHg)', color: 'var(--info)', yAxisId: 'right' }
          ]}
        />

        {showForm ? (
          <div className="card" style={{ marginTop: 14 }}>
            <div className="grid-4">
              <div className="field">
                <label>Date</label>
                <input type="date" value={draft.date} onChange={(e) => setDraft({ ...draft, date: e.target.value })} />
              </div>
              <div className="field">
                <label>Weight (lbs)</label>
                <input type="number" step="0.1" value={draft.weightLbs} onChange={(e) => setDraft({ ...draft, weightLbs: e.target.value })} />
              </div>
              <div className="field">
                <label>Resting HR</label>
                <input type="number" value={draft.restingHr} onChange={(e) => setDraft({ ...draft, restingHr: e.target.value })} />
              </div>
              <div className="field">
                <label>Systolic / Diastolic</label>
                <div className="row">
                  <input type="number" placeholder="SYS" value={draft.systolic} onChange={(e) => setDraft({ ...draft, systolic: e.target.value })} />
                  <input type="number" placeholder="DIA" value={draft.diastolic} onChange={(e) => setDraft({ ...draft, diastolic: e.target.value })} />
                </div>
              </div>
            </div>
            <div className="row" style={{ marginTop: 12, justifyContent: 'flex-end' }}>
              <button className="btn btn-ghost btn-sm" onClick={() => setShowForm(false)}>Cancel</button>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => {
                  addHealthEntry({
                    date: draft.date,
                    weightLbs: draft.weightLbs ? Number(draft.weightLbs) : undefined,
                    restingHr: draft.restingHr ? Number(draft.restingHr) : undefined,
                    systolic: draft.systolic ? Number(draft.systolic) : undefined,
                    diastolic: draft.diastolic ? Number(draft.diastolic) : undefined
                  });
                  setDraft({ date: todayIso(), weightLbs: '', restingHr: '', systolic: '', diastolic: '' });
                  setShowForm(false);
                }}
              >
                Save Entry
              </button>
            </div>
          </div>
        ) : (
          <button className="btn btn-ghost btn-block" style={{ marginTop: 14 }} onClick={() => setShowForm(true)}>
            + ADD MANUAL ENTRY
          </button>
        )}
      </Card>
    </>
  );
}
