
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlchemyStage, OutputType } from '../types';
import { STAGE_CONFIGS } from '../constants';
import { Cpu, Search, Crown, ShieldCheck, Microscope, Wand, Zap, Activity, Image } from 'lucide-react';

interface ProcessingRelayProps {
  stage: AlchemyStage;
  outputType: OutputType;
  subType: string;
  originalDetails: string;
}

const characterMeta = {
  [AlchemyStage.ARCHITECT]: { icon: Cpu, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30', accent: 'blue' },
  [AlchemyStage.CRITIC]: { icon: Microscope, color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30', accent: 'red' },
  [AlchemyStage.MASTER]: { icon: Crown, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/30', accent: 'amber' },
  [AlchemyStage.RE_ARCHITECT]: { icon: ShieldCheck, color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/30', accent: 'green' },
  [AlchemyStage.RE_CRITIC]: { icon: Search, color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/30', accent: 'purple' },
  [AlchemyStage.FINAL_POLISH]: { icon: Wand, color: 'text-white', bg: 'bg-purple-600/30', border: 'border-white/50', accent: 'white' },
  [AlchemyStage.GENERATING_IMAGE]: { icon: Image, color: 'text-teal-400', bg: 'bg-teal-500/10', border: 'border-teal-500/30', accent: 'teal' },
};

const FLAVOR_TEXTS: Record<AlchemyStage, string[]> = {
  [AlchemyStage.IDLE]: [],
  [AlchemyStage.ARCHITECT]: ["Writing the base idea...", "Setting up the structure...", "Connecting the dots..."],
  [AlchemyStage.CRITIC]: ["Adding more detail...", "Making it more creative...", "Checking for clarity..."],
  [AlchemyStage.MASTER]: ["Improving the wording...", "Matching your style...", "Making it look professional..."],
  [AlchemyStage.RE_ARCHITECT]: ["Fixing the goals...", "Keeping it focused...", "Polishing the main point..."],
  [AlchemyStage.RE_CRITIC]: ["Checking technical bits...", "Adding expert keywords...", "Double-checking everything..."],
  [AlchemyStage.FINAL_POLISH]: ["Finishing touches...", "Almost ready...", "Prompt finalized..."],
  [AlchemyStage.GENERATING_IMAGE]: ["Preparing the canvas...", "Mixing the digital paints...", "Conjuring pixels..."],
};

const ManaParticle: React.FC<{ index: number }> = ({ index }) => {
  const randomX = Math.random() * 400 - 200;
  const randomY = Math.random() * 400 - 200;
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
      animate={{ 
        opacity: [0, 0.6, 0], 
        scale: [0, 1.2, 0],
        x: randomX,
        y: randomY
      }}
      transition={{ 
        duration: 4 + Math.random() * 2, 
        repeat: Infinity, 
        delay: index * 0.3,
        ease: "easeInOut" 
      }}
      className="absolute w-1 h-1 bg-purple-500 rounded-full blur-[1px]"
    />
  );
};

const ProcessingRelay: React.FC<ProcessingRelayProps> = ({ stage, outputType, subType, originalDetails }) => {
  const [logIndex, setLogIndex] = useState(0);
  const meta = characterMeta[stage] || characterMeta[AlchemyStage.ARCHITECT];
  const Icon = meta.icon;

  const stages = [
    AlchemyStage.ARCHITECT,
    AlchemyStage.CRITIC,
    AlchemyStage.MASTER,
    AlchemyStage.RE_ARCHITECT,
    AlchemyStage.RE_CRITIC,
    AlchemyStage.FINAL_POLISH,
    AlchemyStage.GENERATING_IMAGE,
  ];

  const currentIndex = stages.indexOf(stage);
  const totalSteps = outputType === OutputType.IMAGE ? stages.length : stages.length - 1;
  const progress = Math.round(((currentIndex + 1) / totalSteps) * 100);

  useEffect(() => {
    const interval = setInterval(() => {
      setLogIndex((prev) => (prev + 1) % (FLAVOR_TEXTS[stage]?.length || 1));
    }, 2500);
    return () => clearInterval(interval);
  }, [stage]);

  return (
    <div className="w-full max-w-3xl flex flex-col items-center justify-center min-h-[500px] relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <ManaParticle key={i} index={i} />
        ))}
      </div>

      <div className="relative mb-12 w-full flex flex-col items-center text-center">
        <p className="text-[10px] uppercase font-bold tracking-widest text-zinc-500 mb-2">
            Transmuting idea for a <strong className="text-purple-400">{outputType}</strong> in <strong className="text-purple-400">{subType}</strong> style:
        </p>
        <div className="max-w-xl mx-auto p-4 bg-zinc-950/50 rounded-lg border border-zinc-800/50">
           <p className="text-zinc-300 italic text-sm line-clamp-2">"{originalDetails}"</p>
        </div>
      </div>

      <div className="relative mb-24 w-full flex flex-col items-center">
        <div className={`absolute inset-0 bg-${meta.accent}-500/5 blur-[120px] rounded-full transition-colors duration-1000`} />
        
        <AnimatePresence mode="wait">
          <motion.div
            key={stage}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.1, y: -20 }}
            className="flex flex-col items-center relative z-10 w-full"
          >
            <div className="mb-14 relative w-full max-w-lg">
               <div className="bg-zinc-900/90 backdrop-blur-3xl border border-white/10 px-10 py-10 rounded-[2.5rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] text-center relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
                  
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <Activity className={`w-3.5 h-3.5 ${meta.color} animate-pulse`} />
                    <span className="text-[9px] font-black tracking-[0.4em] text-zinc-500 uppercase">Step {currentIndex + 1} of {totalSteps}</span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 tracking-tight italic">
                    {STAGE_CONFIGS[stage].description}
                  </h3>

                  <div className="h-6 overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={logIndex}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-[10px] font-mono font-bold text-zinc-600 uppercase tracking-widest"
                      >
                        {FLAVOR_TEXTS[stage][logIndex]}
                      </motion.p>
                    </AnimatePresence>
                  </div>
               </div>
               
               <motion.div 
                 animate={{ y: [0, 5, 0] }}
                 transition={{ duration: 2, repeat: Infinity }}
                 className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-8 bg-zinc-900 border-r border-b border-white/10 rotate-45"
               />
            </div>

            <div className={`w-40 h-40 rounded-full ${meta.bg} border-2 ${meta.border} flex items-center justify-center relative shadow-[0_0_60px_rgba(0,0,0,0.4)]`}>
               {[...Array(3)].map((_, i) => (
                 <motion.div
                   key={i}
                   className={`absolute w-full h-full border border-${meta.accent}-500/5 rounded-full`}
                   animate={{ 
                     rotate: i % 2 === 0 ? 360 : -360,
                     scale: [1, 1.1, 1]
                   }}
                   transition={{ 
                     rotate: { duration: 12 + i * 4, repeat: Infinity, ease: "linear" },
                     scale: { duration: 5, repeat: Infinity }
                   }}
                 />
               ))}

               <motion.div
                 animate={{ 
                   scale: [1, 1.05, 1],
                   rotate: [0, 5, 0, -5, 0]
                 }}
                 transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               >
                 <Icon className={`w-16 h-16 ${meta.color}`} />
               </motion.div>

               <div className="absolute -bottom-10 whitespace-nowrap bg-black/40 backdrop-blur-md px-4 py-1 rounded-full border border-white/5">
                 <h4 className="text-white font-black text-[10px] uppercase tracking-[0.5em] ml-[0.5em] italic">
                   {STAGE_CONFIGS[stage].label}
                 </h4>
               </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="w-full max-w-sm px-8">
        <div className="flex justify-between items-end mb-4">
          <div className="flex flex-col">
            <span className="text-[9px] font-black text-zinc-600 uppercase tracking-[0.4em]">Progress</span>
            <div className="flex items-center gap-2">
               <Zap className="w-3 h-3 text-amber-500 fill-amber-500" />
               <span className="text-sm font-black text-purple-400">{progress}%</span>
            </div>
          </div>
          <span className="text-xs font-bold text-white tracking-tight italic">
            {stage === AlchemyStage.GENERATING_IMAGE ? 'Conjuring Image...' : 'Writing Super Prompt...'}
          </span>
        </div>

        <div className="relative h-2 w-full bg-zinc-900 rounded-full overflow-hidden border border-white/5 p-[1.5px]">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative h-full bg-gradient-to-r from-purple-700 via-purple-500 to-indigo-400 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.5)]"
          />
        </div>
        
        <p className="mt-4 text-center text-[8px] font-bold text-zinc-700 uppercase tracking-[0.3em]">
          Working on your prompt • Please wait a moment
        </p>
      </div>
    </div>
  );
};

export default ProcessingRelay;