import { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';

export default function Settings() {
  const settings = useAppStore((s) => s.settings);
  const updateSettings = useAppStore((s) => s.updateSettings);
  const resetAll = useAppStore((s) => s.resetAll);

  const [confirming, setConfirming] = useState(false);

  return (
    <>
      <ScreenHeader title="SETTINGS" />

      <Card>
        <div className="settings-list">
          <div className="settings-row">
            <span>Profile</span>
            <input
              type="text"
              value={settings.profileName}
              onChange={(e) => updateSettings({ profileName: e.target.value })}
              style={{
                background: 'transparent',
                border: 'none',
                textAlign: 'right',
                color: 'var(--accent)',
                fontWeight: 700,
                width: 200
              }}
            />
          </div>

          <div className="settings-row">
            <span>Units</span>
            <select
              value={settings.units}
              onChange={(e) => updateSettings({ units: e.target.value as 'imperial' | 'metric' })}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--accent)',
                fontWeight: 700
              }}
            >
              <option value="imperial">Imperial (lbs)</option>
              <option value="metric">Metric (kg)</option>
            </select>
          </div>

          <div className="settings-row">
            <span>Reminders</span>
            <span className="right">›</span>
          </div>

          <div className="settings-row">
            <span>Data management</span>
            <span className="right">›</span>
          </div>

          <div className="settings-row">
            <span>Theme</span>
            <select
              value={settings.theme}
              onChange={(e) => updateSettings({ theme: e.target.value as 'dark' | 'light' })}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--accent)',
                fontWeight: 700
              }}
            >
              <option value="dark">Dark</option>
              <option value="light">Light</option>
            </select>
          </div>

          <div className="settings-row">
            <span>Privacy policy</span>
            <span className="right">›</span>
          </div>

          <div className="settings-row">
            <span>Rate this app</span>
            <span className="right">›</span>
          </div>

          <div className="settings-row">
            <span>About</span>
            <span className="right">BT Training Log v0.1.0</span>
          </div>
        </div>
      </Card>

      <Card>
        {confirming ? (
          <div className="col">
            <div className="banner" style={{ borderColor: 'var(--danger)', color: 'var(--danger)', background: 'transparent' }}>
              This will erase all logged data and restore the default seed. Continue?
            </div>
            <div className="row" style={{ justifyContent: 'flex-end' }}>
              <button className="btn btn-ghost btn-sm" onClick={() => setConfirming(false)}>Cancel</button>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => {
                  resetAll();
                  setConfirming(false);
                }}
              >
                Yes, reset
              </button>
            </div>
          </div>
        ) : (
          <button className="btn btn-danger btn-block" onClick={() => setConfirming(true)}>
            RESET ALL DATA
          </button>
        )}
      </Card>
    </>
  );
}
