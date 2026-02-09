
import React from 'react';
import { Settings, Sparkles, HelpCircle, BookHeart } from 'lucide-react';
import ASaiLogo from './ASaiLogo';

interface HeaderProps {
  onGoHome: () => void;
  onOpenSettings: () => void;
  onOpenShowcase: () => void;
  onOpenGuide: () => void;
  onOpenLibrary: () => void;
}

const Header: React.FC<HeaderProps> = ({ onGoHome, onOpenSettings, onOpenShowcase, onOpenGuide, onOpenLibrary }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800/50 flex items-center justify-between px-6 z-50">
      <button 
        onClick={onGoHome}
        className="flex items-center group transition-transform active:scale-95"
      >
        <div className="relative flex items-center">
          <ASaiLogo size={32} />
          <div className="absolute inset-0 -inset-x-2 blur-md bg-purple-600/20 rounded-lg group-hover:bg-purple-600/40 transition-all"></div>
        </div>
      </button>

      <div className="flex items-center gap-3">
         <button 
          onClick={onOpenShowcase}
          className="p-2.5 bg-zinc-900/50 hover:bg-zinc-800 rounded-xl border border-zinc-800 transition-all text-amber-400 hover:text-amber-300 flex items-center gap-2 px-4"
        >
          <Sparkles className="w-4 h-4" />
          <span className="text-xs font-bold">Showcase</span>
        </button>
        <button 
          onClick={onOpenLibrary}
          className="p-2.5 bg-zinc-900/50 hover:bg-zinc-800 rounded-xl border border-zinc-800 transition-all text-zinc-400 hover:text-white"
        >
          <BookHeart className="w-5 h-5" />
        </button>
        <button 
          onClick={onOpenGuide}
          className="p-2.5 bg-zinc-900/50 hover:bg-zinc-800 rounded-xl border border-zinc-800 transition-all text-zinc-400 hover:text-white"
        >
          <HelpCircle className="w-5 h-5" />
        </button>
        <button 
          onClick={onOpenSettings}
          className="p-2.5 bg-zinc-900/50 hover:bg-zinc-800 rounded-xl border border-zinc-800 transition-all text-zinc-400 hover:text-white"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </nav>
  );
};

export default Header;