
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BookHeart, Inbox, Repeat, Copy, Check, Trash2 } from 'lucide-react';
import { SavedPrompt } from '../types';

interface HistoryPanelProps {
  isOpen: boolean;
  onClose: () => void;
  library: SavedPrompt[];
  onDeletePrompt: (id: number) => void;
  onUsePrompt: (originalDetails: string) => void;
}

const formatRelativeTime = (isoString: string) => {
    const date = new Date(isoString);
    const now = new Date();
    const seconds = Math.round((now.getTime() - date.getTime()) / 1000);
    const minutes = Math.round(seconds / 60);
    const hours = Math.round(minutes / 60);
    const days = Math.round(hours / 24);

    if (seconds < 60) return "just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
};

const HistoryPanel: React.FC<HistoryPanelProps> = ({ isOpen, onClose, library, onDeletePrompt, onUsePrompt }) => {
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const handleUsePrompt = (details: string) => {
    onUsePrompt(details);
    onClose();
  };

  const handleCopy = (id: number, prompt: string) => {
    navigator.clipboard.writeText(prompt);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="relative w-full max-w-md h-full bg-zinc-950 border-l border-white/5 flex flex-col"
          >
            <div className="flex-shrink-0 p-6 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <BookHeart className="w-5 h-5 text-purple-400" />
                <h2 className="text-xl font-bold text-white">Prompt Library</h2>
              </div>
              <button onClick={onClose} className="p-1 text-zinc-500 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-6">
              {library.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center text-zinc-600">
                  <Inbox className="w-12 h-12 mb-4" />
                  <h3 className="font-bold text-zinc-400">Your library is empty</h3>
                  <p className="text-sm">Saved prompts will appear here.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {library.map((p) => (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-4 group"
                    >
                      <p className="text-sm font-bold text-zinc-200 line-clamp-2 mb-2">
                        {p.originalDetails}
                      </p>
                      <p className="text-xs text-zinc-500 font-mono mb-4">
                        {formatRelativeTime(p.timestamp)}
                      </p>
                      <div className="flex items-center justify-end gap-2 border-t border-zinc-800 pt-3">
                        <button onClick={() => handleUsePrompt(p.originalDetails)} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-zinc-300 hover:text-white bg-zinc-800 hover:bg-zinc-700 rounded-md transition-colors" title="Use This Idea">
                          <Repeat className="w-3 h-3" />
                          Use
                        </button>
                        <button onClick={() => handleCopy(p.id, p.prompt)} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-zinc-300 hover:text-white bg-zinc-800 hover:bg-zinc-700 rounded-md transition-colors" title="Copy Super Prompt">
                          {copiedId === p.id ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
                          {copiedId === p.id ? 'Copied' : 'Copy'}
                        </button>
                        <button onClick={() => onDeletePrompt(p.id)} className="p-2 text-zinc-400 hover:text-red-500 hover:bg-red-500/10 rounded-md transition-colors" title="Delete Prompt">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default HistoryPanel;