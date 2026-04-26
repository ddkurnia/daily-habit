import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check } from 'lucide-react';
import { HabitCategory } from '../types';
import { cn } from '../lib/utils';

interface AddHabitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (habit: any) => void;
}

const CATEGORIES: { label: string; value: HabitCategory; icon: string; color: string }[] = [
  { label: 'Air', value: 'water', icon: 'Droplets', color: 'blue' },
  { label: 'Latihan', value: 'exercise', icon: 'Dumbbell', color: 'rose' },
  { label: 'Nutrisi', value: 'nutrition', icon: 'Apple', color: 'amber' },
  { label: 'Tidur', value: 'sleep', icon: 'Moon', color: 'indigo' },
  { label: 'Pikiran', value: 'mindfulness', icon: 'Wind', color: 'teal' },
  { label: 'Produktivitas', value: 'productivity', icon: 'Zap', color: 'violet' },
  { label: 'Lainnya', value: 'other', icon: 'Star', color: 'emerald' },
];

export function AddHabitModal({ isOpen, onClose, onAdd }: AddHabitModalProps) {
  const [name, setName] = useState('');
  const [goal, setGoal] = useState('1');
  const [unit, setUnit] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !goal) return;

    onAdd({
      name,
      goal: parseInt(goal),
      unit: unit || 'kali',
      category: selectedCategory.value,
      icon: selectedCategory.icon,
      color: selectedCategory.color,
    });

    // Reset
    setName('');
    setGoal('1');
    setUnit('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-x-4 bottom-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[500px] bg-white rounded-[32px] shadow-2xl z-50 p-8 md:p-10 overflow-hidden border border-gray-100"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-black text-[#1B2559]">Tambah Kebiasaan</h2>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-gray-50 rounded-full text-gray-400 transition-colors cursor-pointer"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-3">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest block">Nama Kebiasaan</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Baca Buku, Lari pagi..."
                  className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all font-semibold text-[#1B2559]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest block">Target Harian</label>
                  <input
                    type="number"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    min="1"
                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-blue-500 outline-none font-semibold text-[#1B2559]"
                    required
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest block">Satuan</label>
                  <input
                    type="text"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    placeholder="Contoh: halaman, menit"
                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-blue-500 outline-none font-semibold text-[#1B2559]"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest block">Pilih Kategori</label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.value}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={cn(
                        "px-5 py-2.5 rounded-xl text-xs font-black tracking-wider transition-all border uppercase",
                        selectedCategory.value === cat.value
                          ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-100 scale-105"
                          : "bg-white border-gray-100 text-gray-400 hover:border-gray-300"
                      )}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-5 bg-gray-900 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-gray-200 mt-4 cursor-pointer"
              >
                Simpan Kebiasaan
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
