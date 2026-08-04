import type { AppState } from './types';

function isoMonday(d = new Date()): string {
  const x = new Date(d);
  const day = x.getDay(); // 0 Sun .. 6 Sat
  const diff = (day === 0 ? -6 : 1 - day);
  x.setDate(x.getDate() + diff);
  return x.toISOString().slice(0, 10);
}

function isoToday(offset = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

export function buildSeed(): AppState {
  const weekStartIso = isoMonday();

  return {
    weekStartIso,
    trainingDays: [
      {
        id: 'day-1',
        weekId: weekStartIso,
        dayNumber: 1,
        name: 'PUSH',
        focus: 'Chest • Shoulders Triceps + Row',
        exercises: [
          { id: 'e1', name: 'Bench Press', setsTarget: 4, repsTarget: '6-8', weight: 185, completed: false },
          { id: 'e2', name: 'OH DB Press', setsTarget: 3, repsTarget: '8-10', weight: 50, completed: false },
          { id: 'e3', name: 'Incline DB Press', setsTarget: 3, repsTarget: '10', weight: 60, completed: false },
          { id: 'e4', name: 'Lateral Raises', setsTarget: 3, repsTarget: '12', weight: 15, completed: false },
          { id: 'e5', name: 'Tricep Pushdowns', setsTarget: 3, repsTarget: '12', weight: 70, completed: false },
          { id: 'e6', name: 'Rower // Zone 2', setsTarget: 1, repsTarget: '15 min steady', durationSec: 900, completed: false }
        ]
      },
      {
        id: 'day-2',
        weekId: weekStartIso,
        dayNumber: 2,
        name: 'PULL',
        focus: 'Back • Biceps + Bike Sprints',
        exercises: [
          { id: 'e7', name: 'Pull-Up', setsTarget: 4, repsTarget: 'AMRAP', completed: false },
          { id: 'e8', name: 'Barbell Row', setsTarget: 4, repsTarget: '6-8', weight: 155, completed: false },
          { id: 'e9', name: 'Lat Pulldown', setsTarget: 3, repsTarget: '10', weight: 130, completed: false },
          { id: 'e10', name: 'Face Pulls', setsTarget: 3, repsTarget: '12', weight: 40, completed: false },
          { id: 'e11', name: 'Bicep Curls', setsTarget: 3, repsTarget: '12', weight: 30, completed: false },
          { id: 'e12', name: 'Bike // Sprints', setsTarget: 6, repsTarget: '30s on / 60s off', durationSec: 540, completed: false }
        ]
      },
      {
        id: 'day-3',
        weekId: weekStartIso,
        dayNumber: 3,
        name: 'LEGS + CORE',
        focus: 'Lower Body + Rower Sprints',
        exercises: [
          { id: 'e13', name: 'Back Squat', setsTarget: 4, repsTarget: '6-8', weight: 225, completed: false },
          { id: 'e14', name: 'Romanian Deadlift', setsTarget: 3, repsTarget: '8', weight: 185, completed: false },
          { id: 'e15', name: 'Walking Lunge', setsTarget: 3, repsTarget: '10/leg', weight: 30, completed: false },
          { id: 'e16', name: 'Leg Curl', setsTarget: 3, repsTarget: '12', weight: 90, completed: false },
          { id: 'e17', name: 'Plank', setsTarget: 3, repsTarget: '60s', durationSec: 60, completed: false },
          { id: 'e18', name: 'Rower // Sprints', setsTarget: 5, repsTarget: '500m', durationSec: 720, completed: false }
        ]
      }
    ],

    healthEntries: Array.from({ length: 7 }, (_, i) => ({
      id: `h-${i}`,
      date: isoToday(-(6 - i)),
      weightLbs: 186 - i * 0.2,
      restingHr: 58 - Math.floor(i / 3),
      systolic: 122 - i,
      diastolic: 78 - Math.floor(i / 2)
    })),

    supplements: [
      { id: 's1', name: 'Protein', dose: '1g/lb bodyweight', checked: true },
      { id: 's2', name: 'Fish Oil', dose: '2-3g EPA/DHA', checked: true },
      { id: 's3', name: 'Calcium', dose: '1,000mg', checked: false },
      { id: 's4', name: 'Zinc', dose: '30mg', checked: false, isNew: true },
      { id: 's5', name: 'Vitamin D3', dose: '2,000-5,000 IU', checked: true },
      { id: 's6', name: 'Magnesium Glycinate', dose: '300mg', checked: false },
      { id: 's7', name: 'Creatine', dose: '5g', checked: true }
    ],

    dailyHabits: {
      proteinTargetG: 180,
      waterTargetGal: 1,
      hitProteinTarget: true,
      hydrationLocked: true,
      sevenPlusSleep: false,
      mealPrepDone: false
    },

    groceryStores: [
      { id: 'aldi', name: 'ALDI', location: 'Plantation' },
      { id: 'walmart', name: 'Walmart', location: 'Plantation' },
      { id: 'publix', name: 'Publix', location: 'Sunrise' },
      { id: 'tjs', name: "Trader Joe's", location: 'Sunrise' },
      { id: 'costco', name: 'Costco', location: 'Sunrise' }
    ],

    groceryItems: [
      { id: 'g1', name: 'Chicken Breast (1 lb)', prices: { aldi: 2.49, walmart: 2.88, publix: 4.49, tjs: 3.99, costco: 2.99 }, inList: true },
      { id: 'g2', name: 'Brown Rice (2 lb)', prices: { aldi: 1.69, walmart: 1.98, publix: 2.79, tjs: 2.49, costco: 1.99 }, inList: true },
      { id: 'g3', name: 'Eggs (1 dozen)', prices: { aldi: 1.49, walmart: 2.12, publix: 2.99, tjs: 2.89, costco: 2.29 }, inList: true },
      { id: 'g4', name: 'Oats (42 oz)', prices: { aldi: 1.79, walmart: 2.48, publix: 3.79, tjs: 3.49, costco: 2.99 }, inList: true },
      { id: 'g5', name: 'Bananas (1 lb)', prices: { aldi: 0.59, walmart: 0.68, publix: 0.79, tjs: 0.69, costco: 0.63 }, inList: true },
      { id: 'g6', name: 'Ground Beef (1 lb)', prices: { aldi: 4.29, walmart: 4.96, publix: 6.49, tjs: 5.99, costco: 4.79 }, inList: true },
      { id: 'g7', name: 'Greek Yogurt (32 oz)', prices: { aldi: 2.49, walmart: 3.12, publix: 4.69, tjs: 3.99, costco: 3.29 }, inList: true }
    ],

    exerciseLibrary: [
      {
        id: 'lib-bench',
        name: 'Bench Press',
        category: 'Chest',
        muscles: ['Chest', 'Shoulders', 'Triceps'],
        instructions: [
          'Lie flat on bench with feet planted.',
          'Grip bar slightly wider than shoulder width.',
          'Lower bar to mid-chest.',
          'Press up explosively to lockout.',
          'Repeat for desired reps.'
        ]
      },
      {
        id: 'lib-squat',
        name: 'Squat',
        category: 'Legs',
        muscles: ['Quads', 'Glutes', 'Hamstrings'],
        instructions: [
          'Set bar across upper back.',
          'Stand feet shoulder-width apart.',
          'Sit back and down, knees tracking toes.',
          'Descend to at least parallel.',
          'Drive through midfoot back to standing.'
        ]
      },
      {
        id: 'lib-deadlift',
        name: 'Deadlift',
        category: 'Back',
        muscles: ['Back', 'Glutes', 'Hamstrings'],
        instructions: [
          'Stand with mid-foot under bar.',
          'Hinge and grip bar just outside knees.',
          'Brace, flatten back, take slack out.',
          'Push the floor away and stand up tall.',
          'Lower under control.'
        ]
      },
      {
        id: 'lib-pullup',
        name: 'Pull-Up',
        category: 'Back',
        muscles: ['Back', 'Biceps'],
        instructions: [
          'Hang from bar, hands shoulder-width.',
          'Set scapula by pulling shoulders down.',
          'Pull chest toward bar.',
          'Lower under control to full hang.',
          'Repeat without kipping.'
        ]
      },
      {
        id: 'lib-ohp',
        name: 'Overhead Press',
        category: 'Shoulders',
        muscles: ['Shoulders', 'Triceps'],
        instructions: [
          'Bar at clavicle, elbows just in front.',
          'Brace core, glutes tight.',
          'Press straight up, head moves through.',
          'Lock out overhead.',
          'Lower under control.'
        ]
      },
      {
        id: 'lib-lunge',
        name: 'Lunge',
        category: 'Legs',
        muscles: ['Quads', 'Glutes'],
        instructions: [
          'Step forward into a long stride.',
          'Lower until back knee nearly touches floor.',
          'Front shin near vertical.',
          'Drive through front heel back to start.',
          'Alternate legs.'
        ]
      },
      {
        id: 'lib-plank',
        name: 'Plank',
        category: 'Core',
        muscles: ['Core'],
        instructions: [
          'Forearms on floor, elbows under shoulders.',
          'Body in a straight line head to heel.',
          'Squeeze glutes and brace abs.',
          'Breathe normally.',
          'Hold for prescribed time.'
        ]
      }
    ],

    settings: {
      units: 'imperial',
      theme: 'dark',
      profileName: 'Athlete'
    },

    backup: {
      totalWeeksSaved: 1
    }
  };
}
