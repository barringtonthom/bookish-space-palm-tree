import { useAppStore } from '../store/useAppStore';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';
import Checkbox from '../components/Checkbox';

export default function Fuel() {
  const supplements = useAppStore((s) => s.supplements);
  const habits = useAppStore((s) => s.dailyHabits);
  const toggleSupplement = useAppStore((s) => s.toggleSupplement);
  const updateHabits = useAppStore((s) => s.updateHabits);

  return (
    <>
      <ScreenHeader title="FUEL" />

      <Card title="Supplement stack" right={<span className="small muted">DAILY</span>}>
        <div className="col" style={{ gap: 2 }}>
          {supplements.map((s) => (
            <Checkbox key={s.id} checked={s.checked} onToggle={() => toggleSupplement(s.id)}>
              <strong>{s.name}</strong>{' '}
              <span className="muted small">{s.dose}</span>
              {s.isNew ? <span className="tag-new">NEW</span> : null}
            </Checkbox>
          ))}
        </div>
      </Card>

      <Card title="Daily habits">
        <div className="grid-2">
          <div className="row" style={{ gap: 12 }}>
            <div className="stat-tile grow">
              <div className="stat-label">Protein target</div>
              <input
                className="stat-value"
                type="number"
                value={habits.proteinTargetG}
                onChange={(e) => updateHabits({ proteinTargetG: Number(e.target.value) || 0 })}
                style={{
                  background: 'transparent',
                  border: 'none',
                  textAlign: 'center',
                  width: '100%',
                  color: 'var(--text)'
                }}
              />
              <div className="tiny muted">grams</div>
            </div>
            <div className="stat-tile grow">
              <div className="stat-label">Water target</div>
              <input
                className="stat-value"
                type="number"
                step="0.1"
                value={habits.waterTargetGal}
                onChange={(e) => updateHabits({ waterTargetGal: Number(e.target.value) || 0 })}
                style={{
                  background: 'transparent',
                  border: 'none',
                  textAlign: 'center',
                  width: '100%',
                  color: 'var(--text)'
                }}
              />
              <div className="tiny muted">gallons</div>
            </div>
          </div>

          <div className="col" style={{ gap: 2 }}>
            <Checkbox checked={habits.hitProteinTarget} onToggle={() => updateHabits({ hitProteinTarget: !habits.hitProteinTarget })}>
              Hit protein target
            </Checkbox>
            <Checkbox checked={habits.hydrationLocked} onToggle={() => updateHabits({ hydrationLocked: !habits.hydrationLocked })}>
              Hydration locked in
            </Checkbox>
            <Checkbox checked={habits.sevenPlusSleep} onToggle={() => updateHabits({ sevenPlusSleep: !habits.sevenPlusSleep })}>
              7+ hours sleep
            </Checkbox>
            <Checkbox checked={habits.mealPrepDone} onToggle={() => updateHabits({ mealPrepDone: !habits.mealPrepDone })}>
              Sunday meal prep done
            </Checkbox>
          </div>
        </div>
      </Card>
    </>
  );
}
