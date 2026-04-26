export type HabitCategory = 'water' | 'exercise' | 'nutrition' | 'sleep' | 'mindfulness' | 'productivity' | 'other';

export interface Habit {
  id: string;
  name: string;
  category: HabitCategory;
  goal: number; // e.g., 8 glasses, 30 minutes
  unit: string;  // e.g., 'glasses', 'mins'
  icon: string;  // Lucide icon name
  color: string; // Tailwind color class
  createdAt: number;
}

export interface HabitLog {
  id: string;
  habitId: string;
  date: string; // ISO Date YYYY-MM-DD
  value: number;
}

export interface DailySummary {
  date: string;
  completionRate: number;
}
