
import React, { useState } from 'react';
import { UserPlan } from '../types';
import { Lock, Lightbulb, Loader, FlaskConical, ArrowRight } from 'lucide-react';
import { generateRemixSuggestion } from '../services/remixService';
import { motion, AnimatePresence } from 'framer-motion';

interface RemixBoxProps {
  plan: UserPlan;
  originalDetails: string;
  finalPrompt: string;
  onApplyRemix: (remixIdea: string) => void;
  onUpgrade: () => void;
}

const RemixBox: React.FC<RemixBoxProps> = ({ plan, originalDetails, finalPrompt, onApplyRemix, onUpgrade }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const isPro = plan === UserPlan.PRO || plan === UserPlan.PLUS;

  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      const result = await generateRemixSuggestion(originalDetails, finalPrompt);
      setSuggestion(result);
    } catch (error) {
      console.error("Remix generation failed:", error);
      setSuggestion("Sorry, the Alchemist couldn't think of a remix right now. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  
  if (!isPro) {
    return (
      <div className="w-full max-w-2xl mx-auto relative group">
         <div className="absolute -inset-px bg-gradient-to-r from-zinc-700 via-zinc-800 to-zinc-700 rounded-3xl blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
         <div className="relative flex flex-col sm:flex-row items-center justify-between gap-6 bg-zinc-900/80 border border-zinc-800 rounded-3xl p-8 backdrop-blur-lg">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-zinc-800/50 rounded-2xl flex items-center justify-center border border-zinc-700">
                <Lock className="w-6 h-6 text-zinc-500" />
            </div>
            <div>
              <h4 className="font-black text-white tracking-tighter text-xl italic">UNLOCK PROMPT REMIX</h4>
              <p className="text-zinc-500 text-sm font-medium">Get AI-powered suggestions to improve your prompt.</p>
            </div>
          </div>
          <button onClick={onUpgrade} className="w-full sm:w-auto px-8 py-4 bg-purple-600 text-white font-black rounded-2xl transition-all hover:bg-purple-500 active:scale-95 text-xs tracking-widest uppercase">
            UPGRADE NOW
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="w-full max-w-2xl mx-auto bg-black/20 border border-purple-500/20 rounded-3xl p-8 backdrop-blur-xl shadow-2xl shadow-purple-900/20">
      <div className="flex items-center gap-4 mb-5">
        <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center border border-purple-500/20">
            <FlaskConical className="w-5 h-5 text-purple-400" />
        </div>
        <h4 className="font-black text-white tracking-tighter text-xl italic">ALCHEMY REMIX</h4>
      </div>

      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div key="loader" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="flex items-center justify-center h-24">
            <Loader className="w-8 h-8 text-purple-500 animate-spin" />
          </motion.div>
        ) : suggestion ? (
          <motion.div key="suggestion" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}}>
            <p className="text-zinc-200 text-lg leading-relaxed mb-6 font-medium">"{suggestion}"</p>
            <button
                onClick={() => onApplyRemix(suggestion)}
                className="group flex items-center justify-center gap-3 w-full py-4 bg-purple-600 text-white font-black rounded-2xl transition-all hover:bg-purple-500 active:scale-95 text-xs tracking-widest uppercase"
            >
                <span>APPLY REMIX</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        ) : (
          <motion.div key="button" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
             <p className="text-zinc-400 text-sm leading-relaxed mb-6">Want a different spin on your idea? The Alchemist can suggest a creative change in theme, style, or perspective.</p>
            <button
                onClick={handleGenerate}
                className="group flex items-center justify-center gap-3 w-full py-4 bg-zinc-800 text-white font-black rounded-2xl transition-all hover:bg-zinc-700 active:scale-95 text-xs tracking-widest uppercase border border-zinc-700"
            >
                <Lightbulb className="w-4 h-4 text-amber-400 transition-all group-hover:scale-125" />
                <span>GENERATE A REMIX SUGGESTION</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RemixBox;