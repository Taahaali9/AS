
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { SHOWCASE_PROMPTS } from '../constants';
import { OutputType } from '../types';
import ASaiLogo from './ASaiLogo';

interface LandingPageProps {
  onEnterPricing: () => void;
}

interface ShowcaseCardProps {
  item: typeof SHOWCASE_PROMPTS[0];
  index: number;
}

const ShowcaseCard: React.FC<ShowcaseCardProps> = ({ item, index }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
    whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
    viewport={{ once: true, amount: 0.5 }}
    className="bg-zinc-900/50 border border-white/5 rounded-3xl p-6 relative overflow-hidden group h-full flex flex-col"
  >
    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/10 blur-[50px] rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
    
    <div className="flex-grow">
      <p className="font-bold text-zinc-200 mb-3 text-lg">"{item.original}"</p>
      <p className="text-sm text-zinc-400 leading-relaxed font-mono border-l-2 border-zinc-700 pl-4 h-32 overflow-hidden text-ellipsis">
        {item.prompt}
      </p>
    </div>
    <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 uppercase tracking-widest mt-4 flex-shrink-0">
      <span>{item.type}</span>
      <span className="text-zinc-700">/</span>
      <span>{item.style}</span>
    </div>
  </motion.div>
);

const AnimatedTitle = ({ text }: { text: string }) => {
  const words = text.split(" ");

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.2 * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", damping: 12, stiffness: 100 },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: { type: "spring", damping: 12, stiffness: 100 },
    },
  };

  return (
     <motion.h1
      variants={container}
      initial="hidden"
      animate="visible"
      className="text-5xl md:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white to-zinc-400 uppercase italic"
    >
      {words.map((word, index) => (
        <motion.span
          key={index}
          variants={child}
          className="inline-block mr-[0.25em]"
        >
          {word}
        </motion.span>
      ))}
    </motion.h1>
  );
};


const LandingPage: React.FC<LandingPageProps> = ({ onEnterPricing }) => {
  return (
    <div className="min-h-screen text-zinc-100 overflow-x-hidden">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800/50 flex items-center justify-between px-6 z-50">
        <div className="flex items-center">
            <ASaiLogo />
        </div>
        <button
            onClick={onEnterPricing}
            className="px-5 py-2.5 bg-zinc-800 text-white rounded-lg text-xs font-bold transition-colors hover:bg-zinc-700"
        >
            Get Started
        </button>
      </header>
      
      {/* Hero Section */}
      <main className="pt-32 pb-24 px-6 relative isolate">
         <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute top-0 left-0 w-[80vw] h-[80vh] bg-purple-600/10 blur-[200px] rounded-full -translate-x-1/2 -translate-y-1/4" />
         </div>
        <div className="text-center max-w-4xl mx-auto">
          <AnimatedTitle text="Turn Simple Ideas into Extraordinary Prompts" />
        </div>
      </main>

      {/* Showcase & CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
           <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            viewport={{ once: true, amount: 0.5 }}
            className="text-center mb-16"
           >
                <div className="inline-flex items-center gap-2 px-4 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-xs font-bold text-amber-400 mb-4">
                    <Sparkles className="w-3 h-3" />
                    <span>See The Power</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white">
                    From Mundane to Magical
                </h2>
                <p className="mt-4 text-lg text-zinc-400 max-w-xl mx-auto">
                    See how basic ideas are transmuted into powerful, detailed instructions.
                </p>
           </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {SHOWCASE_PROMPTS.map((item, index) => (
              <ShowcaseCard key={index} item={item} index={index} />
            ))}
          </div>

          <div className="text-center">
            <button
                onClick={onEnterPricing}
                className="group relative inline-flex items-center justify-center gap-3 px-10 py-6 bg-purple-600 text-white font-black rounded-[2rem] transition-all duration-700 overflow-hidden shadow-[0_30px_60px_-15px_rgba(168,85,247,0.4)] active:scale-[0.98] pulse-animate text-sm tracking-widest uppercase"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-indigo-600 to-purple-500 bg-[length:200%_100%] group-hover:animate-[shimmer_2s_linear_infinite] opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative z-10">GET YOUR SUPER PROMPT NOW</span>
                <ArrowRight className="w-5 h-5 relative z-10 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-12 px-6">
        <div className="max-w-6xl mx-auto text-center flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-zinc-600 font-bold tracking-widest uppercase">
                © {new Date().getFullYear()} ASai. ALL RIGHTS RESERVED.
            </p>
            {/* BABY STEPS: Create a Discord server and paste your invite link here */}
            <a href="https://discord.gg/K5e5XCCZkK" target="_blank" rel="noopener noreferrer" className="text-xs text-zinc-500 hover:text-white font-bold transition-colors">
                Join our Discord
            </a>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;