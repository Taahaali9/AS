
import React, { useState, useMemo } from 'react';
import { ChevronLeft, BarChart2, BookOpen, Shield, Zap, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { SavedPrompt } from '../types';

interface AdminDashboardProps {
  usage: any;
  library: SavedPrompt[];
  onBack: () => void;
}

const ActivityChart = ({ history }: { history: { [date: string]: number } }) => {
  const chartData = useMemo(() => {
    const data = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const dateString = date.toISOString().split('T')[0];
      data.push({
        date: dateString,
        label: date.toLocaleDateString('en-US', { weekday: 'short' }),
        count: history[dateString] || 0,
      });
    }
    return data;
  }, [history]);

  const maxCount = Math.max(...chartData.map(d => d.count), 5); // Minimum height for visual appeal

  return (
    <div className="flex justify-between items-end h-40 gap-2 p-4 bg-zinc-950/50 rounded-2xl">
      {chartData.map((day, index) => (
        <div key={index} className="flex-1 flex flex-col items-center justify-end gap-2 group">
          <div className="relative w-full h-full flex items-end justify-center">
             <motion.div
               initial={{ height: 0 }}
               animate={{ height: `${(day.count / maxCount) * 100}%` }}
               transition={{ duration: 0.5, ease: 'easeOut' }}
               className="w-3/4 bg-purple-600 rounded-t-md group-hover:bg-purple-500 transition-colors"
             >
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    {day.count}
                </span>
             </motion.div>
          </div>
          <span className="text-[10px] font-bold text-zinc-500">{day.label}</span>
        </div>
      ))}
    </div>
  );
};


const AdminDashboard: React.FC<AdminDashboardProps> = ({ usage, library, onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredLibrary = useMemo(() => {
    if (!searchTerm) return library;
    return library.filter(p => 
      p.originalDetails.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.prompt.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, library]);

  return (
    <motion.div
      key="dashboard"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="w-full flex flex-col h-full"
    >
        <div className="flex-shrink-0">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center border border-white/5">
                <BarChart2 className="w-6 h-6 text-purple-500" />
               </div>
               <h2 className="text-3xl font-black text-white italic tracking-tighter">ADMIN DASHBOARD</h2>
            </div>
            <button onClick={onBack} className="flex items-center gap-2 text-xs text-zinc-400 hover:text-white transition-colors">
                <ChevronLeft className="w-4 h-4" /> Back
            </button>
          </div>
        </div>

        <div className="space-y-8 overflow-y-auto pr-2 -mr-4 flex-grow">
            {/* METRICS */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-black/40 rounded-2xl p-4 border border-white/5">
                <Shield className="w-4 h-4 text-zinc-500 mb-2" />
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Plan</p>
                <p className="text-xl font-black text-white">{usage.plan}</p>
              </div>
              <div className="bg-black/40 rounded-2xl p-4 border border-white/5">
                <Zap className="w-4 h-4 text-zinc-500 mb-2" />
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Today</p>
                <p className="text-xl font-black text-white">{usage.todayCount}</p>
              </div>
              <div className="bg-black/40 rounded-2xl p-4 border border-white/5">
                <BookOpen className="w-4 h-4 text-zinc-500 mb-2" />
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Saved</p>
                <p className="text-xl font-black text-white">{library.length}</p>
              </div>
            </div>

            {/* CHART */}
            <div>
              <label className="block text-[10px] font-black text-zinc-600 uppercase tracking-[0.3em] mb-3 ml-2">7-Day Activity</label>
              <ActivityChart history={usage.history} />
            </div>

            {/* LIBRARY */}
            <div>
              <label className="block text-[10px] font-black text-zinc-600 uppercase tracking-[0.3em] mb-3 ml-2">Full Library</label>
               <div className="relative mb-3">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                  <input
                    type="text"
                    placeholder="Search library..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-black/40 border border-white/5 rounded-xl pl-10 pr-4 py-2 text-xs text-white focus:outline-none focus:border-purple-500/50 transition-all font-mono"
                  />
               </div>
               <div className="bg-black/40 rounded-2xl p-2 border border-white/5 space-y-2 max-h-[200px] overflow-y-auto">
                {filteredLibrary.length > 0 ? filteredLibrary.map(p => (
                   <details key={p.id} className="group bg-zinc-900/50 p-3 rounded-lg cursor-pointer">
                      <summary className="text-xs font-bold text-zinc-300 list-none flex justify-between items-center">
                        <span className="line-clamp-1 pr-4">{p.originalDetails}</span>
                        <ChevronLeft className="w-4 h-4 text-zinc-500 group-open:rotate-[-90deg] transition-transform" />
                      </summary>
                      <div className="mt-3 pt-3 border-t border-zinc-700/50">
                        <p className="text-xs text-zinc-400 whitespace-pre-wrap font-mono">{p.prompt}</p>
                      </div>
                   </details>
                )) : (
                  <p className="text-center text-xs text-zinc-600 py-4">No prompts found.</p>
                )}
               </div>
            </div>
        </div>
    </motion.div>
  );
};

export default AdminDashboard;