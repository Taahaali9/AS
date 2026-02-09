
import React, { useState } from 'react';
import AlchemyChamber from './components/AlchemyChamber';
import LandingPage from './components/LandingPage';
import PricingPage from './components/PricingPage';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'pricing' | 'chamber'>('landing');

  const handleEnterPricing = () => setView('pricing');
  const handleEnterChamber = () => setView('chamber');
  const handleGoHome = () => setView('landing');

  return (
    <>
      {view === 'landing' && <LandingPage onEnterPricing={handleEnterPricing} />}
      {view === 'pricing' && <PricingPage onPlanSelected={handleEnterChamber} onBack={handleGoHome} />}
      {view === 'chamber' && <AlchemyChamber onGoHome={handleGoHome} />}
    </>
  );
};

export default App;