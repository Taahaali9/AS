
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import PricingCard from './PricingCard';
import { STRIPE_PRO_LINK, STRIPE_PLUS_LINK, PLAN_GENERATION_LIMITS } from '../constants';
import { UserPlan } from '../types';
import { useUsage } from '../hooks/useUsage';
import ASaiLogo from './ASaiLogo';

interface PricingPageProps {
  onPlanSelected: () => void;
  onBack: () => void;
}

const PricingPage: React.FC<PricingPageProps> = ({ onPlanSelected, onBack }) => {
  const usage = useUsage();

  const handleSelectFree = () => {
    usage.setPlan(UserPlan.FREE);
    onPlanSelected();
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-6 bg-zinc-950 text-white relative">
        <button 
            onClick={onBack}
            className="absolute top-6 left-6 flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
        >
            <ChevronLeft className="w-4 h-4" /> Back
        </button>
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="w-full max-w-6xl flex flex-col items-center"
        >
            <div className="text-center mb-16">
                <div className="inline-flex items-center justify-center p-5 bg-purple-500/10 rounded-3xl mb-6 border border-purple-500/20 shadow-[0_0_40px_rgba(168,85,247,0.1)]">
                  <ASaiLogo size={40} />
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tighter italic">
                CHOOSE YOUR VESSEL
                </h2>
                <p className="text-zinc-400 max-w-md mx-auto text-lg">
                Select a plan to begin your journey into prompt engineering with ASai.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl px-4">
                <PricingCard 
                name="FREE VESSEL"
                price="$0"
                plan={UserPlan.FREE}
                ctaText="Continue with Free"
                onClick={handleSelectFree}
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
                link={STRIPE_PRO_LINK}
                highlighted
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
                link={STRIPE_PLUS_LINK}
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
        </motion.div>
    </div>
  );
};

export default PricingPage;