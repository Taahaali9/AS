
import React, { useEffect } from 'react';
import { AlchemyState, OutputType, UserPlan, ChainStep } from '../types';
import { SUBTYPE_OPTIONS, STARTER_PROMPTS, ASPECT_RATIOS, DEFAULT_SUBTYPE } from '../constants';
import { Waves, Power, Plus, Trash2, GitBranch, Settings2, SlidersHorizontal, BrainCircuit, Crown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUsage } from '../hooks/useUsage';
import ASaiLogo from './ASaiLogo';

interface InputFormProps {
  state: AlchemyState;
  setState: React.Dispatch<React.SetStateAction<AlchemyState>>;
  onSubmit: () => void;
}

const InputForm: React.FC<InputFormProps> = ({ state, setState, onSubmit }) => {
  const usage = useUsage();
  const isProOrPlus = usage.plan === UserPlan.PRO || usage.plan === UserPlan.PLUS;
  const isPlus = usage.plan === UserPlan.PLUS;

  useEffect(() => {
    // If user's plan changes and they have Image selected but are not PLUS,
    // default them back to PDF to avoid being in an invalid state.
    if (state.outputType === OutputType.IMAGE && usage.plan !== UserPlan.PLUS) {
      setState(prev => ({
        ...prev,
        outputType: OutputType.PDF,
        subType: DEFAULT_SUBTYPE[OutputType.PDF],
      }));
    }
  }, [usage.plan, state.outputType, setState]);


  const handleChainStepChange = (id: number, value: string) => {
    const newSteps = state.chainSteps.map(step => 
      step.id === id ? { ...step, details: value } : step
    );
    setState(prev => ({ ...prev, chainSteps: newSteps }));
  };

  const addChainStep = () => {
    if (state.chainSteps.length < 5) {
      const newStep: ChainStep = { id: Date.now(), details: '' };
      setState(prev => ({ ...prev, chainSteps: [...prev.chainSteps, newStep] }));
    }
  };

  const removeChainStep = (id: number) => {
    if (state.chainSteps.length > 1) {
      const newSteps = state.chainSteps.filter(step => step.id !== id);
      setState(prev => ({ ...prev, chainSteps: newSteps }));
    }
  };

  const hasContent = state.isChained 
    ? state.chainSteps.some(step => step.details.trim()) 
    : state.customDetails.trim();
    
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-3xl bg-zinc-900/40 border border-zinc-800/80 rounded-[2.5rem] p-10 shadow-2xl backdrop-blur-xl relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
      
      <div className="flex justify-between items-start mb-12">
        <div>
          <div className="h-[50px] flex items-center">
            <ASaiLogo size={48} />
          </div>
          <p className="text-zinc-500 text-[10px] mt-2 font-mono uppercase tracking-[0.5em] flex items-center gap-2">
            <Power className="w-3 h-3 text-green-500 animate-pulse" />
            AI System Ready
          </p>
        </div>
      </div>
      
      <div className="space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* CATEGORY */}
          <div className="space-y-4">
            <label className="block text-[10px] font-black text-zinc-600 uppercase tracking-[0.3em] ml-2">Choose Category</label>
            <div className="flex gap-2 p-1.5 bg-black/40 rounded-2xl border border-zinc-800/50 backdrop-blur-md">
              {Object.values(OutputType).map((type) => {
                const isImage = type === OutputType.IMAGE;
                const canUseImage = usage.plan === UserPlan.PLUS;
                const isDisabled = isImage && !canUseImage;

                return (
                  <button
                    key={type}
                    onClick={() => !isDisabled && setState(prev => ({...prev, outputType: type, subType: SUBTYPE_OPTIONS[type][0]}))}
                    disabled={isDisabled}
                    className={`relative flex-1 py-3 rounded-xl text-[10px] font-black tracking-widest transition-all duration-300 ${
                      state.outputType === type 
                      ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/40 scale-105' 
                      : isDisabled 
                      ? 'text-zinc-700 bg-zinc-900/50 cursor-not-allowed'
                      : 'text-zinc-600 hover:text-zinc-400'
                    }`}
                  >
                    {type.toUpperCase()}
                    {isDisabled && (
                       <span className="absolute -top-2 -right-2 flex items-center gap-1 text-[8px] bg-blue-500 text-white px-1.5 py-0.5 rounded-full font-bold">
                         <Crown className="w-2 h-2" /> PLUS
                       </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
          
          {/* STYLE */}
          <div className="space-y-4">
            <label className="block text-[10px] font-black text-zinc-600 uppercase tracking-[0.3em] ml-2">Pick a Style</label>
            <div className="relative">
              <select
                value={state.subType}
                onChange={(e) => setState(prev => ({...prev, subType: e.target.value}))}
                className="w-full bg-black/40 text-white border border-zinc-800/50 rounded-2xl px-6 py-3.5 text-xs font-black tracking-widest focus:outline-none focus:border-purple-500/50 transition-all appearance-none cursor-pointer hover:bg-black/60"
              >
                {SUBTYPE_OPTIONS[state.outputType].map(opt => (
                  <option key={opt} value={opt} className="bg-zinc-900">{opt.toUpperCase()}</option>
                ))}
              </select>
              <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                <Waves className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        {/* PROMPT STARTERS */}
        <div>
            <label className="block text-[10px] font-black text-zinc-600 uppercase tracking-[0.3em] ml-2 mb-3">Need Inspiration? Try a starter</label>
            <div className="flex flex-wrap gap-3">
                {STARTER_PROMPTS[state.outputType].map(starter => (
                    <button key={starter.title} onClick={() => setState(p => ({...p, customDetails: starter.prompt, isChained: false}))} className="px-4 py-2 bg-zinc-800/50 rounded-lg text-xs font-medium text-zinc-300 border border-zinc-700/50 hover:bg-zinc-800 hover:border-zinc-700 transition-all">
                        {starter.title}
                    </button>
                ))}
            </div>
        </div>

        {/* MAIN INPUT AREA */}
        <div className="relative group">
          <div className="flex justify-between items-end mb-4 px-2">
            <label className="block text-[10px] font-black text-zinc-600 uppercase tracking-[0.3em]">Your Vision</label>
            {isPlus && (
              <label className="flex items-center gap-2 cursor-pointer">
                 <span className="text-xs font-bold text-zinc-400">Spell Chain</span>
                 <div className="relative">
                     <input type="checkbox" checked={state.isChained} onChange={e => setState(p => ({...p, isChained: e.target.checked}))} className="sr-only peer" />
                     <div className="w-10 h-5 bg-zinc-800 rounded-full peer peer-checked:after:translate-x-full after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border after:border-zinc-800 after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-purple-600" />
                 </div>
              </label>
            )}
          </div>
          
          <div className="relative transition-all duration-700 rounded-[2.5rem] border p-2 bg-black/20 border-zinc-800/50 group-hover:border-zinc-700">
            <AnimatePresence mode="wait">
              {state.isChained && isPlus ? (
                <motion.div key="chain" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="p-6 space-y-4">
                  {state.chainSteps.map((step, index) => (
                    <motion.div key={step.id} initial={{opacity:0, y:10}} animate={{opacity:1, y:0, transition:{delay: index * 0.1}}} className="flex items-start gap-3">
                      <div className="flex-shrink-0 flex flex-col items-center">
                        <span className="text-xs font-mono text-purple-400 font-bold bg-purple-900/50 rounded-full w-6 h-6 flex items-center justify-center border border-purple-800">{index + 1}</span>
                        {index < state.chainSteps.length - 1 && <div className="w-px h-6 bg-purple-800/50 my-1"/>}
                      </div>
                      <textarea
                        value={step.details}
                        onChange={(e) => handleChainStepChange(step.id, e.target.value)}
                        placeholder={`Describe step ${index + 1}...`}
                        className="w-full bg-transparent text-white rounded-lg px-4 py-3 min-h-[60px] focus:outline-none transition-all placeholder:text-zinc-600 resize-y focus:bg-zinc-900/50"
                      />
                       <button onClick={() => removeChainStep(step.id)} disabled={state.chainSteps.length <= 1} className="p-2 text-zinc-500 hover:text-red-500 disabled:opacity-20 disabled:hover:text-zinc-500 transition-colors">
                          <Trash2 className="w-4 h-4" />
                       </button>
                    </motion.div>
                  ))}
                  <button onClick={addChainStep} disabled={state.chainSteps.length >= 5} className="w-full flex items-center justify-center gap-2 text-xs text-zinc-400 font-bold py-2 hover:text-white disabled:opacity-50">
                    <Plus className="w-4 h-4" /> Add Step
                  </button>
                </motion.div>
              ) : (
                 <motion.textarea
                    key="single"
                    initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
                    value={state.customDetails}
                    onChange={(e) => setState(p => ({...p, customDetails: e.target.value}))}
                    placeholder="Describe what you want to create..."
                    className="w-full bg-transparent text-white rounded-[2.2rem] px-8 py-7 min-h-[220px] focus:outline-none transition-all placeholder:text-zinc-800 resize-none text-lg leading-relaxed font-medium"
                  />
              )}
            </AnimatePresence>
          </div>
        </div>
        
        {/* ADVANCED CONTROLS */}
        {isProOrPlus && (
          <motion.div initial={{opacity:0, height: 0}} animate={{opacity:1, height: 'auto'}} className="overflow-hidden">
            <details className="group">
              <summary className="flex items-center gap-2 text-[10px] font-black text-zinc-600 uppercase tracking-[0.3em] ml-2 cursor-pointer list-none">
                <SlidersHorizontal className="w-3 h-3" />
                Advanced Controls
                <span className="text-purple-500 opacity-0 group-hover:opacity-100 transition-opacity">(Pro)</span>
              </summary>
              <AnimatePresence>
                <motion.div initial={{opacity:0}} animate={{opacity:1, transition: {delay: 0.1}}} className="mt-6 bg-black/30 border border-zinc-800/80 rounded-3xl p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {state.outputType === OutputType.IMAGE ? (
                  <>
                    <div>
                      <label className="block text-xs font-bold text-zinc-400 mb-2">Aspect Ratio</label>
                      <select value={state.aspectRatio} onChange={e => setState(p => ({...p, aspectRatio: e.target.value}))} className="w-full bg-zinc-900/80 text-white border border-zinc-700 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-purple-500 transition-all">
                        {ASPECT_RATIOS.map(r => <option key={r} value={r}>{r}</option>)}
                      </select>
                    </div>
                    <div>
                       <label className="block text-xs font-bold text-zinc-400 mb-2">Negative Prompt</label>
                       <input type="text" value={state.negativePrompt} onChange={e => setState(p => ({...p, negativePrompt: e.target.value}))} placeholder="e.g., blurry, extra fingers" className="w-full bg-zinc-900/80 text-white border border-zinc-700 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-purple-500 transition-all placeholder:text-zinc-600"/>
                    </div>
                  </>
                ) : (
                  <div className="md:col-span-2">
                    <label className="flex justify-between items-center text-xs font-bold text-zinc-400 mb-2">
                      <span>Creativity</span>
                      <span className="font-mono text-purple-400">{state.creativity.toFixed(2)}</span>
                    </label>
                    <input type="range" min="0" max="1" step="0.05" value={state.creativity} onChange={e => setState(p => ({...p, creativity: parseFloat(e.target.value)}))} className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-purple-500"/>
                  </div>
                )}
                </motion.div>
              </AnimatePresence>
            </details>
          </motion.div>
        )}

        <button
          onClick={onSubmit}
          disabled={!hasContent}
          className="group relative w-full py-7 bg-purple-600 text-white font-black rounded-[2rem] transition-all duration-700 disabled:opacity-10 disabled:grayscale disabled:cursor-not-allowed overflow-hidden shadow-[0_30px_60px_-15px_rgba(168,85,247,0.4)] active:scale-[0.98] neon-glow-purple"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-indigo-600 to-purple-500 bg-[length:200%_100%] group-hover:animate-[shimmer_2s_linear_infinite] opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className="relative z-10 tracking-[0.4em] text-sm italic flex items-center justify-center gap-3">
             {state.isChained && isPlus ? <GitBranch className="w-5 h-5"/> : (isProOrPlus ? <BrainCircuit className="w-5 h-5"/> : <Settings2 className="w-5 h-5"/>)}
             GET YOUR SUPER PROMPT
          </span>
        </button>
      </div>
    </motion.div>
  );
};

export default InputForm;