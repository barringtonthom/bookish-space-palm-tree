import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';
import Tabs from '../components/Tabs';
import { formatDuration } from '../utils/date';
import type { Exercise } from '../data/types';

export default function TrainDay() {
  const { dayId } = useParams();
  const navigate = useNavigate();
  const days = useAppStore((s) => s.trainingDays);
  const updateExercise = useAppStore((s) => s.updateExercise);
  const toggleComplete = useAppStore((s) => s.toggleExerciseComplete);
  const removeExercise = useAppStore((s) => s.removeExercise);
  const addExercise = useAppStore((s) => s.addExercise);

  const activeId = useMemo(() => {
    return days.some((d) => d.id === dayId) ? dayId! : days[0]?.id;
  }, [dayId, days]);

  const tabs = days.map((d) => ({ id: d.id, label: `Day ${d.dayNumber}: ${d.name}` }));

  const day = days.find((d) => d.id === activeId);
  const [showAdd, setShowAdd] = useState(false);
  const [draft, setDraft] = useState<{ name: string; setsTarget: number; repsTarget: string; weight?: number }>(
    { name: '', setsTarget: 3, repsTarget: '10', weight: undefined }
  );

  if (!day) {
    return (
      <>
        <ScreenHeader title="TRAIN" right={<Link to="/train" className="small muted">‹ Back</Link>} />
        <Card>No training day found.</Card>
      </>
    );
  }

  return (
    <>
      <ScreenHeader title="TRAIN" right={<Link to="/train" className="small muted">‹ Back</Link>} />

      <Card>
        <Tabs
          tabs={tabs}
          activeId={day.id}
          onChange={(id) => navigate(`/train/day/${id}`)}
        />

        <div className="col-head">
          <span />
          <span className="left">Exercise</span>
          <span className="center">{day.exercises.some((e) => e.durationSec) ? 'Weight / Time' : 'Weight (lbs)'}</span>
          <span className="center">Reps / Time</span>
          <span />
        </div>

        <div>
          {day.exercises.map((ex) => (
            <ExerciseRow
              key={ex.id}
              exercise={ex}
              onToggle={() => toggleComplete(day.id, ex.id)}
              onPatch={(p) => updateExercise(day.id, ex.id, p)}
              onRemove={() => removeExercise(day.id, ex.id)}
            />
          ))}
        </div>

        {showAdd ? (
          <div style={{ marginTop: 14 }} className="card" >
            <div className="grid-4" style={{ alignItems: 'end' }}>
              <div className="field">
                <label>Name</label>
                <input
                  type="text"
                  value={draft.name}
                  onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
                  placeholder="Exercise name"
                />
              </div>
              <div className="field">
                <label>Sets</label>
                <input
                  type="number"
                  value={draft.setsTarget}
                  onChange={(e) => setDraft((d) => ({ ...d, setsTarget: Number(e.target.value) || 0 }))}
                />
              </div>
              <div className="field">
                <label>Reps</label>
                <input
                  type="text"
                  value={draft.repsTarget}
                  onChange={(e) => setDraft((d) => ({ ...d, repsTarget: e.target.value }))}
                />
              </div>
              <div className="field">
                <label>Weight</label>
                <input
                  type="number"
                  value={draft.weight ?? ''}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, weight: e.target.value === '' ? undefined : Number(e.target.value) }))
                  }
                />
              </div>
            </div>
            <div className="row" style={{ marginTop: 12, justifyContent: 'flex-end' }}>
              <button className="btn btn-ghost btn-sm" onClick={() => setShowAdd(false)}>Cancel</button>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => {
                  if (!draft.name.trim()) return;
                  addExercise(day.id, {
                    name: draft.name.trim(),
                    setsTarget: draft.setsTarget,
                    repsTarget: draft.repsTarget,
                    weight: draft.weight
                  });
                  setDraft({ name: '', setsTarget: 3, repsTarget: '10', weight: undefined });
                  setShowAdd(false);
                }}
              >
                Save
              </button>
            </div>
          </div>
        ) : (
          <button
            className="btn btn-primary btn-block"
            style={{ marginTop: 14 }}
            onClick={() => setShowAdd(true)}
          >
            + ADD EXERCISE
          </button>
        )}
      </Card>
    </>
  );
}

interface RowProps {
  exercise: Exercise;
  onToggle: () => void;
  onPatch: (patch: Partial<Exercise>) => void;
  onRemove: () => void;
}

function ExerciseRow({ exercise, onToggle, onPatch, onRemove }: RowProps) {
  const isCardio = !!exercise.durationSec;
  return (
    <div className={`exercise-row ${exercise.completed ? 'completed' : ''}`}>
      <button
        className="thumb"
        onClick={onToggle}
        title={exercise.completed ? 'Mark incomplete' : 'Mark complete'}
        style={{ cursor: 'pointer' }}
      >
        {exercise.completed ? '✓' : '◻'}
      </button>

      <div>
        <div className="exercise-name">{exercise.name}</div>
        <div className="exercise-sub">
          {exercise.setsTarget}×{exercise.repsTarget}
        </div>
      </div>

      {isCardio ? (
        <input
          type="text"
          value={formatDuration(exercise.durationLogged ?? exercise.durationSec)}
          readOnly
          style={{ gridColumn: 'span 2' }}
        />
      ) : (
        <>
          <input
            type="number"
            value={exercise.weightLogged ?? exercise.weight ?? ''}
            onChange={(e) =>
              onPatch({
                weightLogged: e.target.value === '' ? undefined : Number(e.target.value)
              })
            }
          />
          <input
            type="number"
            placeholder={exercise.repsTarget}
            value={exercise.repsLogged ?? ''}
            onChange={(e) =>
              onPatch({
                repsLogged: e.target.value === '' ? undefined : Number(e.target.value)
              })
            }
          />
        </>
      )}

      <button className="icon-btn" onClick={onRemove} title="Remove" aria-label="Remove">⋮</button>
    </div>
  );
}
