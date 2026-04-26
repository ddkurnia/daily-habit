import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Habit, HabitLog } from '../types';
import { Sparkles, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AIInsightsProps {
  habits: Habit[];
  logs: HabitLog[];
}

export function AIInsights({ habits, logs }: AIInsightsProps) {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generateInsight = async () => {
    if (!process.env.GEMINI_API_KEY) return;
    
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const habitData = habits.map(h => {
        const todayLog = logs.find(l => l.habitId === h.id && l.date === new Date().toISOString().split('T')[0]);
        return `${h.name}: ${todayLog?.value || 0}/${h.goal} ${h.unit}`;
      }).join(', ');

      const prompt = `Saya memiliki daftar kebiasaan harian: ${habitData}. 
      Berikan satu tip kesehatan singkat, motivasi, atau wawasan berdasarkan data ini dalam Bahasa Indonesia. 
      Buatlah tetap ramah, singkat (maksimal 2 kalimat), dan berfokus pada kesejahteraan pola hidup modern.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });

      setInsight(response.text || "Tetap semangat menjalani hari sehatmu!");
    } catch (error) {
      console.error("AI Insight Error:", error);
      setInsight("Minum air putih yang cukup adalah kunci energi hari ini.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    generateInsight();
  }, [habits.length]); // Refresh insight when habits structure changes

  return (
    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[28px] p-8 text-white relative overflow-hidden shadow-xl shadow-blue-100">
      <div className="absolute top-0 right-0 p-8 opacity-20 pointer-events-none">
        <Sparkles size={140} />
      </div>
      
      <div className="relative z-10 flex flex-col gap-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2 text-blue-100">
            <Sparkles size={18} className="text-amber-300" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Cerdas Berbasis AI</span>
          </div>
          <button 
            onClick={generateInsight}
            disabled={loading}
            className="p-2 hover:bg-white/10 rounded-xl transition-colors disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
          </button>
        </div>

        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              <div className="h-5 bg-white/10 rounded-full w-3/4 animate-pulse" />
              <div className="h-5 bg-white/10 rounded-full w-1/2 animate-pulse" />
            </motion.div>
          ) : (
            <motion.p 
              key="content"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xl font-bold leading-relaxed max-w-2xl"
            >
              "{insight || "Rencanakan harimu dengan kebiasaan yang lebih baik hari ini."}"
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Helper local since utils might not be fully ready in some contexts or I want to avoid import cycle
function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}
