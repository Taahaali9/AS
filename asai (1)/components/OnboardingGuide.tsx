
import React from 'react';
import { motion } from 'framer-motion';
import { X, Zap, Target, PenTool, BrainCircuit } from 'lucide-react';

interface OnboardingGuideProps {
  onClose: () => void;
}

const steps = [
  {
    icon: Target,
    title: "1. Choose Category",
    description: "Start by selecting what you want to create: an Image, a PDF, or a Script.",
    targetClass: "onboarding-step-1"
  },
  {
    icon: Zap,
    title: "2. Pick a Style",
    description: "Next, choose a specific style within that category to guide the AI.",
    targetClass: "onboarding-step-2"
  },
  {
    icon: PenTool,
    title: "3. Describe Your Vision",
    description: "This is where the magic begins. Write down your idea in simple terms.",
    targetClass: "onboarding-step-3"
  },
  {
    icon: BrainCircuit,
    title: "4. Get Your Super Prompt!",
    description: "Hit the button and let ASai transform your idea into a high-performance prompt.",
    targetClass: "onboarding-step-4"
  }
];

const OnboardingGuide: React.FC<OnboardingGuideProps> = ({ onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-lg bg-zinc-900 border border-purple-500/30 rounded-3xl p-8 shadow-2xl shadow-purple-900/20 flex flex-col max-h-[90vh]"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors z-10">
          <X className="w-5 h-5" />
        </button>
        <div className="text-center mb-8 flex-shrink-0">
            <h2 className="text-2xl font-black text-white italic tracking-tighter">Welcome to the Chamber!</h2>
            <p className="text-zinc-400 text-sm">Here's a quick guide to crafting your first Super Prompt.</p>
        </div>
        <div className="space-y-4 overflow-y-auto flex-grow pr-2 -mr-4">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.15 }}
              className="flex items-start gap-4 p-4 bg-black/40 rounded-xl border border-white/5"
            >
              <div className="flex-shrink-0 w-8 h-8 bg-purple-600/20 rounded-lg flex items-center justify-center border border-purple-500/30">
                <step.icon className="w-4 h-4 text-purple-300" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">{step.title}</h3>
                <p className="text-zinc-400 text-xs">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-8 flex-shrink-0">
          <button 
            onClick={onClose}
            className="w-full py-3 bg-purple-600 text-white font-bold rounded-lg text-xs tracking-widest uppercase hover:bg-purple-500 transition-colors"
          >
            Got it, Let's Create!
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default OnboardingGuide;