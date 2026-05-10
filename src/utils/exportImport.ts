import type { AppState } from '../data/types';

const REQUIRED_KEYS: (keyof AppState)[] = [
  'weekStartIso',
  'trainingDays',
  'healthEntries',
  'supplements',
  'dailyHabits',
  'groceryStores',
  'groceryItems',
  'exerciseLibrary',
  'settings',
  'backup'
];

export function serializeState(state: AppState): string {
  const subset: AppState = {
    weekStartIso: state.weekStartIso,
    trainingDays: state.trainingDays,
    healthEntries: state.healthEntries,
    supplements: state.supplements,
    dailyHabits: state.dailyHabits,
    groceryStores: state.groceryStores,
    groceryItems: state.groceryItems,
    exerciseLibrary: state.exerciseLibrary,
    settings: state.settings,
    backup: state.backup
  };
  return JSON.stringify(subset, null, 2);
}

export function downloadJson(filename: string, json: string): number {
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  return Math.max(1, Math.round(blob.size / 1024));
}

export function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(reader.error ?? new Error('File read failed'));
    reader.readAsText(file);
  });
}

export function parseAndValidate(json: string): AppState {
  const parsed = JSON.parse(json);
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Invalid backup file: not an object');
  }
  for (const key of REQUIRED_KEYS) {
    if (!(key in parsed)) {
      throw new Error(`Invalid backup file: missing field "${key}"`);
    }
  }
  return parsed as AppState;
}
