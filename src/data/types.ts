export type WeekId = string; // ISO date of Monday, e.g. "2024-05-13"

export type DayStatus = 'not_started' | 'partial' | 'complete';

export interface Exercise {
  id: string;
  libraryId?: string;
  name: string;
  setsTarget: number;
  repsTarget: string;       // e.g. "6-8" or "12"
  weight?: number;          // lbs
  durationSec?: number;     // for cardio entries
  weightLogged?: number;
  repsLogged?: number;
  durationLogged?: number;
  completed: boolean;
}

export interface TrainingDay {
  id: string;
  weekId: WeekId;
  dayNumber: 1 | 2 | 3;
  name: string;             // PUSH / PULL / LEGS + CORE
  focus: string;            // "Chest • Shoulders Triceps + Row"
  exercises: Exercise[];
}

export interface HealthEntry {
  id: string;
  date: string;             // ISO date
  weightLbs?: number;
  restingHr?: number;
  systolic?: number;
  diastolic?: number;
}

export interface Supplement {
  id: string;
  name: string;
  dose: string;
  checked: boolean;
  isNew?: boolean;
}

export interface DailyHabits {
  proteinTargetG: number;
  waterTargetGal: number;
  hitProteinTarget: boolean;
  hydrationLocked: boolean;
  sevenPlusSleep: boolean;
  mealPrepDone: boolean;
}

export interface GroceryStore {
  id: string;
  name: string;
  location: string;
}

export interface GroceryItem {
  id: string;
  name: string;
  prices: Record<string, number>; // storeId -> price
  inList: boolean;
}

export interface LibraryExercise {
  id: string;
  name: string;
  category: string;            // Chest, Legs, Back, etc.
  muscles: string[];
  instructions: string[];
  videoUrl?: string;
}

export interface Settings {
  units: 'imperial' | 'metric';
  theme: 'dark' | 'light';
  profileName: string;
}

export interface BackupInfo {
  totalWeeksSaved: number;
  lastExportAt?: string;
  approxFileSizeKb?: number;
}

export interface AppState {
  weekStartIso: WeekId;
  trainingDays: TrainingDay[];
  healthEntries: HealthEntry[];
  supplements: Supplement[];
  dailyHabits: DailyHabits;
  groceryStores: GroceryStore[];
  groceryItems: GroceryItem[];
  exerciseLibrary: LibraryExercise[];
  settings: Settings;
  backup: BackupInfo;
}
