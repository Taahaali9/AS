
import React, { useState } from 'react';
import { X, Gift, ShieldCheck, Crown, ExternalLink, MessageSquare, Disc3 } from 'lucide-react';
import { UserPlan } from '../types';
import { STRIPE_PRO_LINK, PLAN_GENERATION_LIMITS, SENTRY_DSN } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';
import AdminDashboard from './AdminDashboard';
import { usePromptLibrary } from '../hooks/usePromptLibrary';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  usage: any;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, usage }) => {
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [view, setView] = useState<'settings' | 'dashboard'>('settings');
  const library = usePromptLibrary();

  const isSentryActive = SENTRY_DSN !== "PASTE_YOUR_SENTRY_DSN_KEY_HERE";

  if (!isOpen) return null;

  const handleClose = () => {
    onClose();
    setTimeout(() => {
        setView('settings');
        setCode('');
        setStatus('idle');
    }, 300); 
  };
  
  const handleRedeem = () => {
    if (code.toUpperCase() === 'DASHBOARD') {
        setView('dashboard');
        setCode('');
        setStatus('idle');
        return;
    }
  
    if (usage.redeemCode(code)) {
      setStatus('success');
      setTimeout(() => {
        setStatus('idle');
        setCode('');
      }, 3000);
    } else {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={handleClose} />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-lg bg-zinc-900 border border-white/5 rounded-[2.5rem] p-10 shadow-[0_50px_100px_-20px_rgba(0,0,0,1)] overflow-hidden max-h-[90vh] flex flex-col"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/5 blur-[100px] -mr-32 -mt-32 rounded-full" />
        
        <button onClick={handleClose} className="absolute top-8 right-8 text-zinc-500 hover:text-white transition-colors z-20">
          <X className="w-6 h-6" />
        </button>

        <AnimatePresence mode="wait">
          {view === 'dashboard' ? (
            <AdminDashboard 
                key="dashboard"
                usage={usage} 
                library={library.library} 
                onBack={() => setView('settings')} 
            />
          ) : (
            <motion.div
              key="settings"
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              className="w-full flex flex-col flex-1 min-h-0"
            >
                <div className="flex-shrink-0">
                  <div className="flex items-center gap-4 mb-10">
                    <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center border border-white/5">
                      <ShieldCheck className="w-6 h-6 text-purple-500" />
                    </div>
                    <h2 className="text-3xl font-black text-white italic tracking-tighter">CHAMBER SPECS</h2>
                  </div>
                </div>
                <div className="space-y-8 overflow-y-auto pr-2 -mr-4 flex-grow">
                    {/* USER PLAN CARD */}
                    <div className="bg-black/40 rounded-3xl p-6 border border-white/5 relative group">
                        <div className="flex items-center justify-between mb-6">
                           <span className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.3em]">Current Vessel</span>
                           {usage.plan === UserPlan.FREE && (
                             <a href={STRIPE_PRO_LINK} target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold text-purple-400 hover:underline flex items-center gap-1">
                               UPGRADE NOW <ExternalLink className="w-2.5 h-2.5" />
                             </a>
                           )}
                        </div>
                        
                        <div className="flex items-center gap-5">
                          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 ${
                            usage.plan === UserPlan.PLUS ? 'border-blue-500/50 bg-blue-500/10' : 
                            usage.plan === UserPlan.PRO ? 'border-purple-500/50 bg-purple-500/10' : 
                            'border-zinc-800 bg-zinc-900'
                          }`}>
                            {usage.plan === UserPlan.PLUS ? <Crown className="w-7 h-7 text-blue-400" /> : <ShieldCheck className="w-7 h-7 text-purple-400" />}
                          </div>
                          <div>
                            <p className="text-xl font-black text-white uppercase italic">{usage.plan} PLAN</p>
                            <p className="text-xs text-zinc-500 font-medium">
                              {
                                usage.plan === UserPlan.FREE ? `Level 1 Alchemist • ${usage.todayCount}/${PLAN_GENERATION_LIMITS.FREE} used` :
                                usage.plan === UserPlan.PRO ? `Pro Alchemist • ${usage.monthlyCount}/${PLAN_GENERATION_LIMITS.PRO} used this month` :
                                'Master Alchemist • Full Power'
                              }
                            </p>
                          </div>
                        </div>
                    </div>

                    {/* SUPPORT & COMMUNITY */}
                    <div>
                        <label className="block text-[10px] font-black text-zinc-600 uppercase tracking-[0.3em] mb-4 ml-2">Support & Community</label>
                        <div className="grid grid-cols-2 gap-3">
                           {/* BABY STEPS: Replace your-email@example.com with your actual feedback email */}
                           <a href="mailto:your-email@example.com?subject=ASai App Feedback" className="flex items-center justify-center gap-2 bg-black/40 hover:bg-black/80 border border-white/5 rounded-2xl py-3 text-xs font-bold text-white transition-colors">
                              <MessageSquare className="w-4 h-4 text-zinc-400"/> Share Feedback
                           </a>
                           {/* BABY STEPS: Create a Discord server and paste your invite link here */}
                           <a href="https://discord.gg/K5e5XCCZkK" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-black/40 hover:bg-black/80 border border-white/5 rounded-2xl py-3 text-xs font-bold text-white transition-colors">
                             <Disc3 className="w-4 h-4 text-zinc-400"/> Join Discord
                           </a>
                        </div>
                    </div>
                    
                    {/* REDEEM SECTION */}
                    <div>
                        <div className="flex items-center gap-2 mb-4 ml-2">
                            <Gift className="w-4 h-4 text-zinc-600" />
                            <label className="block text-[10px] font-black text-zinc-600 uppercase tracking-[0.3em]">Unlock / Access</label>
                        </div>
                        <div className="flex gap-3">
                          <div className="relative flex-1 group">
                            <input 
                              value={code}
                              onChange={(e) => setCode(e.target.value)}
                              placeholder="Secret Code (or DASHBOARD)"
                              className="w-full bg-black/40 border border-white/5 rounded-2xl px-6 py-4 text-sm text-white focus:outline-none focus:border-purple-500/50 transition-all font-mono"
                            />
                          </div>
                          <button 
                            onClick={handleRedeem}
                            className="px-8 bg-white text-zinc-950 font-black rounded-2xl transition-all hover:scale-105 active:scale-95 text-xs tracking-widest uppercase"
                          >
                            Apply
                          </button>
                        </div>
                        {status === 'success' && <p className="text-green-500 text-[10px] mt-3 font-black uppercase tracking-widest animate-pulse">✨ Vessel Upgraded Successfully!</p>}
                        {status === 'error' && <p className="text-red-500 text-[10px] mt-3 font-black uppercase tracking-widest">❌ Invalid Alchemy Code</p>}
                    </div>
                </div>
                <div className="pt-6 border-t border-white/5 flex justify-between items-center mt-auto flex-shrink-0">
                     <p className="text-[9px] text-zinc-700 font-bold uppercase tracking-[0.4em]">v2.5.0 "LIVE"</p>
                     {isSentryActive && (
                        <div className="flex gap-4 items-center">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-[0.2em]">Sentry Active</span>
                        </div>
                     )}
                </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default SettingsModal;