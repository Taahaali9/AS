
import React, { useState } from 'react';
import { HelpCircle, FlaskConical } from 'lucide-react';
import { motion } from 'framer-motion';

interface QuestioningFormProps {
  questions: string[];
  onSubmit: (answers: string[]) => void;
}

const QuestioningForm: React.FC<QuestioningFormProps> = ({ questions, onSubmit }) => {
  const [answers, setAnswers] = useState<string[]>(new Array(questions.length).fill(''));

  const handleAnswerChange = (index: number, value: string) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(answers);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-2xl bg-zinc-900/40 border border-zinc-800/80 rounded-[2.5rem] p-10 shadow-2xl backdrop-blur-xl relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
      
      <div className="text-center mb-12">
        <div className="inline-flex p-4 bg-purple-500/10 rounded-3xl mb-4 border border-purple-500/20">
            <HelpCircle className="w-8 h-8 text-purple-400" />
        </div>
        <h2 className="text-4xl font-black text-white tracking-tighter italic">
          Perfecting the Vision
        </h2>
        <p className="text-zinc-400 mt-2">
          Just a few questions to refine your Super Prompt.
        </p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        {questions.map((q, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            className="space-y-3"
          >
            <label className="block text-zinc-300 font-medium text-lg text-center">
              {q}
            </label>
            <textarea
              value={answers[i]}
              onChange={(e) => handleAnswerChange(i, e.target.value)}
              placeholder="Your thoughts..."
              className="w-full bg-black/40 text-white border border-zinc-800/50 rounded-2xl px-6 py-3 min-h-[60px] focus:outline-none focus:border-purple-500/50 transition-all placeholder:text-zinc-600 resize-y"
            />
          </motion.div>
        ))}

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: questions.length * 0.15 }}
          type="submit"
          className="group relative w-full py-7 bg-purple-600 text-white font-black rounded-[2rem] transition-all duration-700 overflow-hidden shadow-[0_30px_60px_-15px_rgba(168,85,247,0.4)] active:scale-[0.98] neon-glow-purple"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-indigo-600 to-purple-500 bg-[length:200%_100%] group-hover:animate-[shimmer_2s_linear_infinite] opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className="relative z-10 tracking-[0.4em] text-sm italic flex items-center justify-center gap-3">
            <FlaskConical className="w-5 h-5" />
            CONTINUE TRANSMUTATION
          </span>
        </button>
      </form>
    </motion.div>
  );
};

export default QuestioningForm;