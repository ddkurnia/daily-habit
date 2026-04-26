import React from 'react';
import { motion } from 'motion/react';
import { Habit, HabitLog } from '../types';
import * as Icons from 'lucide-react';
import { cn } from '../lib/utils';
import { Check, Plus, Minus } from 'lucide-react';

interface HabitCardProps {
  key?: string;
  habit: Habit;
  log?: HabitLog;
  onUpdate: (value: number) => void;
  onDelete: () => void;
}

export function HabitCard({ habit, log, onUpdate, onDelete }: HabitCardProps) {
  const currentValue = log?.value || 0;
  const progress = Math.min((currentValue / habit.goal) * 100, 100);
  const isCompleted = currentValue >= habit.goal;

  // @ts-ignore
  const Icon = Icons[habit.icon] || Icons.Circle;

  const colorClasses: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    rose: 'bg-rose-50 text-rose-600 border-rose-100',
    teal: 'bg-teal-50 text-teal-600 border-teal-100',
    amber: 'bg-amber-50 text-amber-600 border-amber-100',
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    violet: 'bg-violet-50 text-violet-600 border-violet-100',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  };

  const progressClasses: Record<string, string> = {
    blue: 'bg-blue-500',
    rose: 'bg-rose-500',
    teal: 'bg-teal-500',
    amber: 'bg-amber-500',
    indigo: 'bg-indigo-500',
    violet: 'bg-violet-500',
    emerald: 'bg-emerald-500',
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-[28px] p-6 shadow-sm border border-white/60 flex flex-col gap-4 relative overflow-hidden group hover:shadow-md transition-shadow"
    >
      <div className="flex justify-between items-start">
        <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", colorClasses[habit.color] || colorClasses.indigo)}>
          <Icon size={24} />
        </div>
        <button 
          onClick={onDelete}
          className="opacity-0 group-hover:opacity-100 transition-opacity p-2 text-gray-300 hover:text-rose-500 rounded-lg cursor-pointer"
        >
          <Icons.Trash2 size={18} />
        </button>
      </div>

      <div>
        <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">{habit.name}</p>
        <p className="text-xl font-bold text-[#1B2559]">
          {currentValue} / {habit.goal} {habit.unit}
        </p>
      </div>

      <div className="mt-2">
        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className={cn("h-full transition-all duration-700", progressClasses[habit.color] || progressClasses.indigo)}
            style={{ boxShadow: `0 0 8px ${habit.color === 'blue' ? 'rgba(59,130,246,0.4)' : 'rgba(0,0,0,0.1)'}` }}
          />
        </div>
      </div>

      <div className="flex items-center gap-2 mt-4">
        <button
          onClick={() => onUpdate(Math.max(0, currentValue - 1))}
          className="flex-1 py-3 px-4 rounded-xl bg-gray-50 text-gray-400 hover:bg-gray-100 transition-colors flex justify-center items-center cursor-pointer"
        >
          <Minus size={18} />
        </button>
        <button
          onClick={() => onUpdate(currentValue + 1)}
          className={cn(
            "flex-[2] py-3 px-4 rounded-xl transition-all flex justify-center items-center gap-2 font-bold text-sm cursor-pointer",
            isCompleted 
              ? "bg-emerald-500 text-white shadow-emerald-100 shadow-lg" 
              : "bg-[#1B2559] text-white hover:bg-black shadow-lg shadow-gray-200"
          )}
        >
          {isCompleted ? <Check size={16} /> : <Plus size={16} />}
          {isCompleted ? "Selesai" : "Update"}
        </button>
      </div>
    </motion.div>
  );
}
