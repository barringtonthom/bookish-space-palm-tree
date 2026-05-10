import { Link } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';
import Ring from '../components/Ring';
import ProgressBar from '../components/ProgressBar';
import Stat from '../components/Stat';
import { weekRangeLabel } from '../utils/date';
import type { TrainingDay } from '../data/types';

function dayCompletion(day: TrainingDay): number {
  if (!day.exercises.length) return 0;
  return day.exercises.filter((e) => e.completed).length / day.exercises.length;
}

function dayStatusLabel(pct: number): { label: string; color: string } {
  if (pct >= 1) return { label: 'COMPLETE', color: 'var(--success)' };
  if (pct > 0) return { label: `${Math.round(pct * 100)}% PARTIAL`, color: 'var(--accent)' };
  return { label: 'NOT STARTED', color: 'var(--muted)' };
}

export default function Train() {
  const days = useAppStore((s) => s.trainingDays);
  const weekStartIso = useAppStore((s) => s.weekStartIso);
  const settings = useAppStore((s) => s.settings);

  const weekPct = days.length
    ? days.reduce((acc, d) => acc + dayCompletion(d), 0) / days.length
    : 0;

  const completeCount = days.filter((d) => dayCompletion(d) >= 1).length;

  const totalVolume = days.reduce((acc, d) => {
    return acc + d.exercises.reduce((a, e) => {
      if (!e.completed) return a;
      const w = e.weightLogged ?? e.weight ?? 0;
      const reps = Number(e.repsLogged ?? parseInt(e.repsTarget, 10)) || 0;
      return a + w * reps * (e.setsTarget || 1);
    }, 0);
  }, 0);

  const totalDurationSec = days.reduce(
    (acc, d) => acc + d.exercises.reduce((a, e) => a + (e.durationLogged ?? e.durationSec ?? 0) * (e.completed ? 1 : 0), 0),
    0
  );
  const hours = Math.floor(totalDurationSec / 3600);
  const minutes = Math.floor((totalDurationSec % 3600) / 60);

  const adherencePct = Math.round(weekPct * 100);

  return (
    <>
      <ScreenHeader title="TRAINING LOG" />

      <Card>
        <div className="week-nav">
          <button className="arrow" aria-label="Previous week">‹</button>
          <div className="label">
            <div>WEEK</div>
            <div className="small">{weekRangeLabel(weekStartIso)}</div>
          </div>
          <button className="arrow" aria-label="Next week">›</button>
          <button className="btn btn-ghost btn-sm" style={{ marginLeft: 12 }}>TODAY</button>
        </div>
      </Card>

      <div className="grid-3">
        {days.map((day) => {
          const pct = dayCompletion(day);
          const status = dayStatusLabel(pct);
          return (
            <Link
              key={day.id}
              to={`/train/day/${day.id}`}
              className="day-card"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="day-num">DAY {day.dayNumber}</div>
              <div className="day-name">{day.name}</div>
              <div className="day-focus">{day.focus}</div>
              <div className="ring-wrap">
                <Ring value={pct} size={66} thickness={6} color={status.color} label={pct >= 1 ? '✓' : pct > 0 ? `${Math.round(pct * 100)}%` : ''} />
              </div>
              <div className="day-status" style={{ color: status.color }}>{status.label}</div>
            </Link>
          );
        })}
      </div>

      <Card title="WEEK PROGRESS" right={<span className="small muted">{completeCount} / {days.length}</span>}>
        <ProgressBar value={weekPct} />
        <div className="between" style={{ marginTop: 8 }}>
          <span className="tiny muted">{Math.round(weekPct * 100)}%</span>
          <span className="tiny muted">{settings.profileName}</span>
        </div>
      </Card>

      <Card title="QUICK STATS">
        <div className="grid-4">
          <Stat
            value={days.reduce((acc, d) => acc + d.exercises.filter((e) => e.completed).length, 0)}
            label="Workouts logged"
          />
          <Stat
            value={Math.round(totalVolume).toLocaleString()}
            label={`Total ${settings.units === 'imperial' ? 'lbs' : 'kg'} volume`}
          />
          <Stat
            value={`${hours}h ${String(minutes).padStart(2, '0')}m`}
            label="Total time training"
          />
          <Stat value={`${adherencePct}%`} label="Adherence score" />
        </div>
      </Card>
    </>
  );
}
