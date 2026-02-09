
import React from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';

interface ErrorDisplayProps {
  message: string;
  onReset: () => void;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message, onReset }) => {
  return (
    <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 p-8 rounded-2xl text-center">
      <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
      <h2 className="text-xl font-bold text-white mb-4">Alchemy Failed</h2>
      <p className="text-zinc-400 mb-8 leading-relaxed">{message}</p>
      <button 
        onClick={onReset}
        className="flex items-center justify-center gap-2 w-full py-3 bg-zinc-800 hover:bg-zinc-750 text-white rounded-xl transition-all"
      >
        <RotateCcw className="w-4 h-4" />
        Restart Chamber
      </button>
    </div>
  );
};

export default ErrorDisplay;