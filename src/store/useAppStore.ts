import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  AppState,
  DailyHabits,
  Exercise,
  GroceryItem,
  HealthEntry,
  Settings,
  Supplement,
  TrainingDay
} from '../data/types';
import { buildSeed } from '../data/seed';

interface Actions {
  // training
  toggleExerciseComplete: (dayId: string, exerciseId: string) => void;
  updateExercise: (dayId: string, exerciseId: string, patch: Partial<Exercise>) => void;
  addExercise: (dayId: string, exercise: Omit<Exercise, 'id' | 'completed'>) => void;
  removeExercise: (dayId: string, exerciseId: string) => void;

  // health
  addHealthEntry: (entry: Omit<HealthEntry, 'id'>) => void;

  // fuel
  toggleSupplement: (id: string) => void;
  updateHabits: (patch: Partial<DailyHabits>) => void;

  // groceries
  setItemPrice: (itemId: string, storeId: string, price: number) => void;
  toggleItemInList: (itemId: string) => void;
  addGroceryItem: (item: Omit<GroceryItem, 'id'>) => void;

  // settings
  updateSettings: (patch: Partial<Settings>) => void;

  // backup / reset
  replaceState: (next: AppState) => void;
  resetAll: () => void;
  noteExport: (sizeKb: number) => void;
}

export type Store = AppState & Actions;

function patchTrainingDay(
  days: TrainingDay[],
  dayId: string,
  patch: (d: TrainingDay) => TrainingDay
): TrainingDay[] {
  return days.map((d) => (d.id === dayId ? patch(d) : d));
}

const STORAGE_KEY = 'bt-training-log:v1';

export const useAppStore = create<Store>()(
  persist(
    (set, get) => ({
      ...buildSeed(),

      toggleExerciseComplete: (dayId, exerciseId) =>
        set((s) => ({
          trainingDays: patchTrainingDay(s.trainingDays, dayId, (d) => ({
            ...d,
            exercises: d.exercises.map((e) =>
              e.id === exerciseId ? { ...e, completed: !e.completed } : e
            )
          }))
        })),

      updateExercise: (dayId, exerciseId, patch) =>
        set((s) => ({
          trainingDays: patchTrainingDay(s.trainingDays, dayId, (d) => ({
            ...d,
            exercises: d.exercises.map((e) =>
              e.id === exerciseId ? { ...e, ...patch } : e
            )
          }))
        })),

      addExercise: (dayId, exercise) =>
        set((s) => ({
          trainingDays: patchTrainingDay(s.trainingDays, dayId, (d) => ({
            ...d,
            exercises: [
              ...d.exercises,
              { ...exercise, id: `e-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, completed: false }
            ]
          }))
        })),

      removeExercise: (dayId, exerciseId) =>
        set((s) => ({
          trainingDays: patchTrainingDay(s.trainingDays, dayId, (d) => ({
            ...d,
            exercises: d.exercises.filter((e) => e.id !== exerciseId)
          }))
        })),

      addHealthEntry: (entry) =>
        set((s) => {
          const id = `h-${Date.now()}`;
          const next: HealthEntry = { id, ...entry };
          // keep entries sorted ascending by date
          const merged = [...s.healthEntries, next].sort((a, b) => a.date.localeCompare(b.date));
          return { healthEntries: merged };
        }),

      toggleSupplement: (id) =>
        set((s) => ({
          supplements: s.supplements.map((sup: Supplement) =>
            sup.id === id ? { ...sup, checked: !sup.checked } : sup
          )
        })),

      updateHabits: (patch) =>
        set((s) => ({ dailyHabits: { ...s.dailyHabits, ...patch } })),

      setItemPrice: (itemId, storeId, price) =>
        set((s) => ({
          groceryItems: s.groceryItems.map((it) =>
            it.id === itemId ? { ...it, prices: { ...it.prices, [storeId]: price } } : it
          )
        })),

      toggleItemInList: (itemId) =>
        set((s) => ({
          groceryItems: s.groceryItems.map((it) =>
            it.id === itemId ? { ...it, inList: !it.inList } : it
          )
        })),

      addGroceryItem: (item) =>
        set((s) => ({
          groceryItems: [
            ...s.groceryItems,
            { ...item, id: `g-${Date.now()}` }
          ]
        })),

      updateSettings: (patch) =>
        set((s) => ({ settings: { ...s.settings, ...patch } })),

      replaceState: (next) => {
        const seed = buildSeed();
        set({
          weekStartIso: next.weekStartIso ?? seed.weekStartIso,
          trainingDays: next.trainingDays ?? seed.trainingDays,
          healthEntries: next.healthEntries ?? seed.healthEntries,
          supplements: next.supplements ?? seed.supplements,
          dailyHabits: next.dailyHabits ?? seed.dailyHabits,
          groceryStores: next.groceryStores ?? seed.groceryStores,
          groceryItems: next.groceryItems ?? seed.groceryItems,
          exerciseLibrary: next.exerciseLibrary ?? seed.exerciseLibrary,
          settings: next.settings ?? seed.settings,
          backup: next.backup ?? seed.backup
        });
      },

      resetAll: () => set({ ...buildSeed() }),

      noteExport: (sizeKb) =>
        set({
          backup: {
            ...get().backup,
            lastExportAt: new Date().toISOString(),
            approxFileSizeKb: sizeKb
          }
        })
    }),
    {
      name: STORAGE_KEY,
      version: 1
    }
  )
);
