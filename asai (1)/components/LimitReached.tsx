

import React from 'react';
import { ZapOff } from 'lucide-react';
import PricingCard from './PricingCard';
import { STRIPE_PRO_LINK, STRIPE_PLUS_LINK, PLAN_GENERATION_LIMITS } from '../constants';
import { UserPlan } from '../types';

interface LimitReachedProps {
  plan: UserPlan;
}

const LimitReached: React.FC<LimitReachedProps> = ({ plan }) => {
  return (
    <div className="w-full max-w-6xl flex flex-col items-center animate-in fade-in zoom-in duration-700">
      <div className="text-center mb-16">
        <div className="inline-flex p-5 bg-red-500/10 rounded-3xl mb-6 border border-red-500/20 shadow-[0_0_40px_rgba(239,68,68,0.1)]">
          <ZapOff className="w-10 h-10 text-red-500" />
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tighter italic">
          ENERGY <span className="text-red-500">DEPLETED</span>
        </h2>
        <p className="text-zinc-400 max-w-md mx-auto text-lg">
          Your free trial has ended or your generation limit is exhausted. Upgrade your vessel to continue creating.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl px-4">
        <PricingCard 
          name="FREE VESSEL"
          price="$0"
          plan={UserPlan.FREE}
          currentPlan={plan}
          link=""
          features={[
            `${PLAN_GENERATION_LIMITS.FREE} Super Prompts per day`,
            "3-day trial period",
            "Standard generation speed",
            "Access to all output styles"
          ]}
        />
        <PricingCard 
          name="PRO VESSEL"
          price="$7"
          plan={UserPlan.PRO}
          currentPlan={plan}
          link={STRIPE_PRO_LINK}
          highlighted={plan === UserPlan.FREE}
          features={[
            "70 Super Prompts per month",
            "Interactive Questioning",
            "Prompt Remix Tool",
            "High-speed generation",
          ]}
        />
        <PricingCard 
          name="MASTER VESSEL"
          price="$15"
          plan={UserPlan.PLUS}
          currentPlan={plan}
          link={STRIPE_PLUS_LINK}
          highlighted={plan === UserPlan.PRO}
          features={[
            "Unlimited Super Prompts",
            "Interactive Questioning",
            "Priority Access to Advanced Models",
            "Deep-Thinking Engine enabled",
            "Save unlimited prompts",
            "Beta access to new tools"
          ]}
        />
      </div>
      
      <p className="mt-16 text-zinc-600 text-[10px] font-bold uppercase tracking-[0.4em]">
        Secure payments powered by Stripe
      </p>
    </div>
  );
};

export default LimitReached;