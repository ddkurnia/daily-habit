/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, LayoutGrid, Calendar, Settings, TrendingUp, Sparkles, User } from 'lucide-react';
import { useHabitStore } from './lib/habitStore';
import { HabitCard } from './components/HabitCard';
import { AIInsights } from './components/AIInsights';
import { StatsOverview } from './components/StatsOverview';
import { AddHabitModal } from './components/AddHabitModal';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { Habit } from './types';

export default function App() {
  const { habits, logs, loading, addHabit, deleteHabit, logHabit } = useHabitStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const today = format(new Date(), 'yyyy-MM-dd');
  const todayDisplay = format(new Date(), 'EEEE, d MMMM', { locale: id });

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
          <p className="text-slate-500 font-medium font-sans">Menyiapkan Habitly...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F7FE] font-sans pb-24 md:pb-8 text-[#1B2559]">
      {/* Sidebar Navigation */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-gray-200 hidden md:flex flex-col z-30">
        <div className="p-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              <Sparkles size={18} />
            </div>
            <span className="text-xl font-bold tracking-tight text-[#1B2559]">HABITLY</span>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <NavItem icon={<LayoutGrid size={20} />} label="Dashboard" active />
          <NavItem icon={<TrendingUp size={20} />} label="Analitik" />
          <NavItem icon={<Calendar size={20} />} label="Kalender" />
          <NavItem icon={<Settings size={20} />} label="Pengaturan" />
        </nav>

        <div className="p-6">
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-4 text-white">
            <p className="text-xs opacity-80 mb-1">Level 12</p>
            <p className="text-sm font-bold mb-3">Master Kebiasaan</p>
            <div className="w-full bg-white/20 h-1.5 rounded-full">
              <div className="w-3/4 bg-white h-1.5 rounded-full"></div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="md:ml-64 flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="h-20 flex items-center justify-between px-10 bg-transparent">
          <div>
            <h1 className="text-2xl font-bold" id="welcome-msg">Halo, Pejuang Sehat! 👋</h1>
            <p className="text-sm text-gray-500 font-medium" id="date-display">{todayDisplay}</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center shadow-sm text-gray-500 cursor-pointer hover:bg-gray-50 transition-all">
              <User size={20} />
            </button>
            <button 
              id="add-habit-btn"
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all flex items-center gap-2"
            >
              <Plus size={20} />
              <span className="hidden sm:inline">Tambah</span>
            </button>
          </div>
        </header>

        <div className="px-10 pb-8 grid grid-cols-12 gap-6 flex-1">
          {/* Left Area: Dashboard Items */}
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
            <AIInsights habits={habits} logs={logs} />
            
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg">Tugas Hari Ini</h3>
                <span className="text-sm font-bold text-blue-600">
                  {habits.length} Aktif
                </span>
              </div>
              
              {habits.length === 0 ? (
                <div className="bg-white rounded-[28px] p-12 text-center border border-gray-100 shadow-sm" id="empty-state">
                  <div className="w-16 h-16 bg-[#F4F7FE] rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                    <LayoutGrid size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-[#1B2559] mb-2">Belum ada kebiasaan</h3>
                  <p className="text-gray-400 mb-6 font-medium">Mulai langkah sehatmu hari ini.</p>
                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className="bg-gray-900 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-gray-200"
                  >
                    Tambah Kebiasaan
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="habits-grid">
                  {habits.map((habit: Habit) => {
                    const habitLog = logs.find(l => l.habitId === habit.id && l.date === today);
                    return (
                      <HabitCard 
                        key={habit.id}
                        habit={habit}
                        log={habitLog}
                        onUpdate={(val) => logHabit(habit.id, val)}
                        onDelete={() => deleteHabit(habit.id)}
                      />
                    );
                  })}
                </div>
              )}
            </section>
          </div>

          {/* Right Area: Stats & Details */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            <StatsOverview habits={habits} logs={logs} />
            
            <div className="bg-white rounded-[28px] p-8 shadow-sm border border-gray-100 text-center">
              <h3 className="font-bold mb-6">Skor Kesehatan</h3>
              <div className="relative w-40 h-40 mx-auto mb-6">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-gray-100" />
                  <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray="440" strokeDashoffset="110" className="text-blue-500 drop-shadow-[0_0_8px_rgba(59,130,246,0.3)]" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-black text-[#1B2559]">75</span>
                  <span className="text-[10px] text-gray-400 uppercase font-black tracking-widest mt-1">Sangat Baik</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 font-medium mb-6">Pertahankan ritme harianmu selama 7 hari untuk medali emas!</p>
              <button className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold text-sm shadow-lg shadow-gray-200 hover:bg-black transition-all">Lihat Detail</button>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Nav */}
      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-100 flex items-center justify-around md:hidden px-4 z-30">
        <MobileNavItem icon={<LayoutGrid size={24} />} active />
        <MobileNavItem icon={<TrendingUp size={24} />} />
        <button 
          id="mobile-add-btn"
          onClick={() => setIsModalOpen(true)}
          className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-100 -mt-8 border-4 border-white"
        >
          <Plus size={24} />
        </button>
        <MobileNavItem icon={<Calendar size={24} />} />
        <MobileNavItem icon={<User size={24} />} />
      </nav>

      <AddHabitModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        onAdd={addHabit}
      />
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <div className={`
      flex items-center gap-4 px-4 py-3 rounded-xl transition-all cursor-pointer group
      ${active ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-400 hover:bg-gray-50 hover:text-[#1B2559]'}
    `}>
      <span className="flex-shrink-0">{icon}</span>
      <span className="text-sm">{label}</span>
    </div>
  );
}

function MobileNavItem({ icon, active = false }: { icon: React.ReactNode; active?: boolean }) {
  return (
    <div className={`p-3 rounded-xl ${active ? 'text-indigo-600' : 'text-slate-400'}`}>
      {icon}
    </div>
  );
}
