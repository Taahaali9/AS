
import React from 'react';
import { Check } from 'lucide-react';
import { UserPlan } from '../types';

interface PricingCardProps {
  name: string;
  price: string;
  features: string[];
  link?: string;
  onClick?: () => void;
  plan: UserPlan;
  currentPlan?: UserPlan;
  highlighted?: boolean;
  ctaText?: string;
}

const PricingCard: React.FC<PricingCardProps> = ({ name, price, features, link, onClick, plan, currentPlan, highlighted, ctaText }) => {
  const isCurrent = plan === currentPlan;

  const ButtonComponent = link ? 'a' : 'button';

  return (
    <div className={`relative flex flex-col p-8 rounded-3xl border transition-all ${
      isCurrent 
      ? 'bg-zinc-950 border-zinc-700 scale-95'
      : highlighted 
      ? 'bg-purple-600/10 border-purple-500 shadow-[0_0_40px_rgba(168,85,247,0.2)] scale-105' 
      : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700'
    }`}>
      {highlighted && !isCurrent && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          Recommended
        </div>
      )}
      <h3 className="text-xl font-bold text-white mb-1">{name}</h3>
      <div className="flex items-baseline gap-1 mb-6">
        <span className="text-3xl font-bold text-white">{price}</span>
        {price !== '$0' && <span className="text-zinc-500 text-sm">/mo</span>}
      </div>
      
      <ul className="space-y-3 mb-8 flex-1">
        {features.map((f, i) => (
          <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
            <Check className={`w-4 h-4 mt-0.5 shrink-0 ${isCurrent ? 'text-zinc-500' : 'text-purple-500'}`} />
            <span className={isCurrent ? 'text-zinc-500' : 'text-zinc-300'}>{f}</span>
          </li>
        ))}
      </ul>

      {isCurrent ? (
        <button
          disabled
          className="w-full py-4 rounded-xl font-bold text-center text-xs tracking-widest uppercase bg-zinc-800 text-zinc-500 cursor-not-allowed"
        >
          Current Plan
        </button>
      ) : (
        <ButtonComponent 
          href={link}
          onClick={onClick}
          target={link ? "_blank" : undefined}
          rel={link ? "noopener noreferrer" : undefined}
          className={`w-full py-4 rounded-xl font-bold text-center transition-all text-xs tracking-widest uppercase ${
            highlighted 
            ? 'bg-purple-600 text-white hover:bg-purple-500 shadow-lg shadow-purple-900/30' 
            : 'bg-zinc-800 text-white hover:bg-zinc-700'
          }`}
        >
          {ctaText || `Choose ${name}`}
        </ButtonComponent>
      )}
    </div>
  );
};

export default PricingCard;