import { useState, useEffect } from 'react';
import { Habit, HabitLog, HabitCategory } from '../types';
import { format } from 'date-fns';

const HABITS_KEY = 'habitly_habits';
const LOGS_KEY = 'habitly_logs';

const INITIAL_HABITS: Habit[] = [
  {
    id: '1',
    name: 'Minum Air',
    category: 'water',
    goal: 8,
    unit: 'gelas',
    icon: 'Droplets',
    color: 'blue',
    createdAt: Date.now(),
  },
  {
    id: '2',
    name: 'Olahraga',
    category: 'exercise',
    goal: 30,
    unit: 'menit',
    icon: 'Dumbbell',
    color: 'rose',
    createdAt: Date.now(),
  },
  {
    id: '3',
    name: 'Meditasi',
    category: 'mindfulness',
    goal: 10,
    unit: 'menit',
    icon: 'Wind',
    color: 'teal',
    createdAt: Date.now(),
  }
];

export function useHabitStore() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [logs, setLogs] = useState<HabitLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedHabits = localStorage.getItem(HABITS_KEY);
    const savedLogs = localStorage.getItem(LOGS_KEY);

    if (savedHabits) {
      setHabits(JSON.parse(savedHabits));
    } else {
      setHabits(INITIAL_HABITS);
      localStorage.setItem(HABITS_KEY, JSON.stringify(INITIAL_HABITS));
    }

    if (savedLogs) {
      setLogs(JSON.parse(savedLogs));
    }
    
    setLoading(false);
  }, []);

  const saveHabits = (newHabits: Habit[]) => {
    setHabits(newHabits);
    localStorage.setItem(HABITS_KEY, JSON.stringify(newHabits));
  };

  const saveLogs = (newLogs: HabitLog[]) => {
    setLogs(newLogs);
    localStorage.setItem(LOGS_KEY, JSON.stringify(newLogs));
  };

  const addHabit = (habit: Omit<Habit, 'id' | 'createdAt'>) => {
    const newHabit: Habit = {
      ...habit,
      id: Math.random().toString(36).substring(2, 9),
      createdAt: Date.now(),
    };
    saveHabits([...habits, newHabit]);
  };

  const deleteHabit = (id: string) => {
    saveHabits(habits.filter(h => h.id !== id));
    saveLogs(logs.filter(l => l.habitId !== id));
  };

  const logHabit = (habitId: string, value: number, date: string = format(new Date(), 'yyyy-MM-dd')) => {
    const existingLogIndex = logs.findIndex(l => l.habitId === habitId && l.date === date);
    
    if (existingLogIndex >= 0) {
      const newLogs = [...logs];
      newLogs[existingLogIndex].value = value;
      saveLogs(newLogs);
    } else {
      const newLog: HabitLog = {
        id: Math.random().toString(36).substring(2, 9),
        habitId,
        date,
        value,
      };
      saveLogs([...logs, newLog]);
    }
  };

  return { habits, logs, loading, addHabit, deleteHabit, logHabit };
}
