import { useRef, useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';
import {
  downloadJson,
  parseAndValidate,
  readFileAsText,
  serializeState
} from '../utils/exportImport';
import { formatLong } from '../utils/date';

export default function ExportImport() {
  const fileRef = useRef<HTMLInputElement>(null);
  const noteExport = useAppStore((s) => s.noteExport);
  const replaceState = useAppStore((s) => s.replaceState);
  const backup = useAppStore((s) => s.backup);

  const [message, setMessage] = useState<{ tone: 'good' | 'bad'; text: string } | null>(null);

  function handleExport() {
    const state = useAppStore.getState();
    const json = serializeState(state);
    const filename = `bt-training-log-${new Date().toISOString().slice(0, 10)}.json`;
    const sizeKb = downloadJson(filename, json);
    noteExport(sizeKb);
    setMessage({ tone: 'good', text: `Exported ${filename} (${sizeKb} KB)` });
  }

  async function handleImport(file: File) {
    try {
      const text = await readFileAsText(file);
      const parsed = parseAndValidate(text);
      replaceState(parsed);
      setMessage({ tone: 'good', text: `Imported ${file.name} successfully` });
    } catch (err) {
      const reason = err instanceof Error ? err.message : 'Unknown error';
      setMessage({ tone: 'bad', text: `Import failed: ${reason}` });
    }
  }

  return (
    <>
      <ScreenHeader title="EXPORT / IMPORT" />

      {message && (
        <div
          className="banner"
          style={{
            color: message.tone === 'good' ? 'var(--success)' : 'var(--danger)',
            borderColor: message.tone === 'good' ? 'var(--success)' : 'var(--danger)',
            background: 'transparent'
          }}
        >
          {message.text}
        </div>
      )}

      <Card title="Export data">
        <p className="small muted" style={{ margin: '0 0 12px' }}>
          Export all your training, health, and grocery data to a JSON file.
        </p>
        <button className="btn btn-primary btn-block" onClick={handleExport}>
          ↓ EXPORT TO JSON
        </button>
      </Card>

      <Card title="Import data">
        <p className="small muted" style={{ margin: '0 0 12px' }}>
          Import a previously exported JSON file to restore your data.
        </p>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          style={{ display: 'none' }}
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleImport(f);
            e.target.value = '';
          }}
        />
        <button className="btn btn-ghost btn-block" onClick={() => fileRef.current?.click()}>
          ↑ IMPORT FROM FILE
        </button>
      </Card>

      <Card title="Backup info">
        <div className="settings-list">
          <div className="settings-row">
            <span>Total weeks saved</span>
            <span className="muted">{backup.totalWeeksSaved}</span>
          </div>
          <div className="settings-row">
            <span>Last export</span>
            <span className="muted">{backup.lastExportAt ? formatLong(backup.lastExportAt.slice(0, 10)) : '—'}</span>
          </div>
          <div className="settings-row">
            <span>File size (approx.)</span>
            <span className="muted">{backup.approxFileSizeKb ? `${backup.approxFileSizeKb} KB` : '—'}</span>
          </div>
        </div>
        <p className="small muted" style={{ marginTop: 12 }}>Tip: Export your data regularly to keep a backup.</p>
      </Card>
    </>
  );
}
