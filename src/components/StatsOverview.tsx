import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { Habit, HabitLog } from '../types';
import { subDays, format, isSameDay } from 'date-fns';

interface StatsOverviewProps {
  habits: Habit[];
  logs: HabitLog[];
}

export function StatsOverview({ habits, logs }: StatsOverviewProps) {
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(new Date(), 6 - i);
    const dateStr = format(date, 'yyyy-MM-dd');
    
    // Calculate overall completion for this day
    const dayLogs = logs.filter(l => l.date === dateStr);
    let totalProgress = 0;
    
    habits.forEach(h => {
      const log = dayLogs.find(l => l.habitId === h.id);
      if (log) {
        totalProgress += Math.min((log.value / h.goal) * 100, 100);
      }
    });

    const completionRate = habits.length > 0 ? totalProgress / habits.length : 0;

    return {
      name: format(date, 'eee'),
      value: Math.round(completionRate),
      fullDate: dateStr
    };
  });

  return (
    <div className="bg-white rounded-[28px] p-6 shadow-sm border border-white/60">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h3 className="font-bold text-[#1B2559] text-lg">Progres Mingguan</h3>
          <p className="text-gray-400 text-xs font-medium uppercase tracking-wider">Persentase Rata-rata</p>
        </div>
        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-lg">+12%</span>
      </div>

      <div className="h-[200px] w-full mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={last7Days} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#cbd5e1', fontSize: 10, fontWeight: 700 }} 
              dy={10}
            />
            <Tooltip 
              cursor={{ fill: '#f8fafc', radius: 8 }}
              contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
              formatter={(value: number) => [`${value}%`, 'Penyelesaian']}
            />
            <Bar 
              dataKey="value" 
              radius={[6, 6, 0, 0]} 
              barSize={24}
              animationDuration={1500}
            >
              {last7Days.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.value === 100 ? '#10b981' : entry.value > 0 ? '#3b82f6' : '#f1f5f9'} 
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
