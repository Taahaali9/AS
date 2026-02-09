
import React from 'react';
import { X, Sparkles, Wand2, Lock, Crown } from 'lucide-react';
import { OutputType, UserPlan } from '../types';
import { SHOWCASE_PROMPTS } from '../constants';
import { motion } from 'framer-motion';

interface ShowcaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUsePrompt: (type: OutputType, style: string, details: string) => void;
  plan: UserPlan;
}

const ShowcaseModal: React.FC<ShowcaseModalProps> = ({ isOpen, onClose, onUsePrompt, plan }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-2xl bg-zinc-900 border border-white/5 rounded-[2.5rem] p-10 shadow-[0_50px_100px_-20px_rgba(0,0,0,1)] overflow-hidden max-h-[90vh] flex flex-col"
      >
        <div className="absolute top-0 left-0 w-64 h-64 bg-amber-500/5 blur-[100px] -ml-32 -mt-32 rounded-full" />
        
        <button onClick={onClose} className="absolute top-8 right-8 text-zinc-500 hover:text-white transition-colors z-20">
          <X className="w-6 h-6" />
        </button>

        <div className="flex-shrink-0 mb-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center border border-white/5">
              <Sparkles className="w-6 h-6 text-amber-400" />
            </div>
            <h2 className="text-3xl font-black text-white italic tracking-tighter">PROMPT SHOWCASE</h2>
          </div>
           <p className="text-zinc-400 mt-2 ml-16 text-sm">A curated collection of prompts to inspire you.</p>
        </div>

        <div className="space-y-4 overflow-y-auto pr-2 -mr-6 flex-grow">
          {SHOWCASE_PROMPTS.map((item, index) => {
            const isImagePrompt = item.type === OutputType.IMAGE;
            const canUse = !isImagePrompt || plan === UserPlan.PLUS;

            return (
              <motion.div 
                key={index} 
                initial={{opacity: 0, y: 20}}
                animate={{opacity: 1, y: 0, transition: {delay: index * 0.1}}}
                className="bg-black/40 rounded-3xl p-6 border border-white/5 group relative"
              >
                {isImagePrompt && !canUse && (
                    <div className="absolute top-4 right-4 flex items-center gap-1 text-[8px] bg-blue-500 text-white px-1.5 py-0.5 rounded-full font-bold z-10">
                      <Crown className="w-2 h-2" /> PLUS
                    </div>
                )}
                <p className="font-bold text-zinc-200 mb-3 text-lg">"{item.original}"</p>
                <p className="text-sm text-zinc-400 leading-relaxed font-mono border-l-2 border-zinc-700 pl-4 mb-4">{item.prompt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                    <span>{item.type}</span>
                    <span>/</span>
                    <span>{item.style}</span>
                  </div>
                  <button 
                    onClick={() => canUse ? onUsePrompt(item.type, item.style, item.original) : undefined}
                    disabled={!canUse}
                    className="px-4 py-2 bg-zinc-800 text-white rounded-lg text-xs font-bold opacity-0 group-hover:opacity-100 transition-all hover:bg-zinc-700 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-zinc-800"
                  >
                    {canUse ? <Wand2 className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                    {canUse ? 'Use This Idea' : 'PLUS Feature'}
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </div>
  );
};

export default ShowcaseModal;