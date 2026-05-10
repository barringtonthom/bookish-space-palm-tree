import { useMemo, useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';

export default function Exercises() {
  const library = useAppStore((s) => s.exerciseLibrary);
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState(library[0]?.id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return library;
    return library.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        e.muscles.some((m) => m.toLowerCase().includes(q))
    );
  }, [query, library]);

  const active = library.find((e) => e.id === activeId) ?? filtered[0] ?? library[0];

  return (
    <>
      <ScreenHeader title="EXERCISES" />

      <div className="grid-2" style={{ alignItems: 'stretch' }}>
        <Card title="Exercise library">
          <div style={{ marginBottom: 10 }}>
            <input
              type="text"
              placeholder="Search exercises..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{
                width: '100%',
                background: 'var(--panel-2)',
                border: '1px solid var(--border)',
                color: 'var(--text)',
                padding: '8px 10px',
                borderRadius: 4
              }}
            />
          </div>

          <div className="lib-list">
            {filtered.map((ex) => (
              <button
                key={ex.id}
                className={`lib-item ${active && active.id === ex.id ? 'active' : ''}`}
                onClick={() => setActiveId(ex.id)}
                style={{ background: 'transparent', textAlign: 'left' }}
              >
                <div className="thumb">🏋</div>
                <div>
                  <div className="name">{ex.name}</div>
                  <div className="cat">{ex.category}</div>
                </div>
              </button>
            ))}
            {!filtered.length && <div className="muted small">No matches.</div>}
          </div>
        </Card>

        <Card title={active?.name ?? 'Select an exercise'}>
          {active ? (
            <>
              <div className="media-tile" style={{ minHeight: 180, marginBottom: 12 }}>
                Demo image / GIF
              </div>

              <div className="muscles" style={{ marginBottom: 14 }}>
                {active.muscles.map((m) => (
                  <span key={m} className="muscle">{m}</span>
                ))}
              </div>

              <div className="card-title">How to perform</div>
              <ol className="steps">
                {active.instructions.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>

              <div className="card-title" style={{ marginTop: 16 }}>Video / GIF</div>
              <div className="media-tile">▶ Watch demo</div>
            </>
          ) : (
            <div className="muted">No exercise selected.</div>
          )}
        </Card>
      </div>
    </>
  );
}
