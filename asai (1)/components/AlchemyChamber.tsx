
import React, { useState, useEffect } from 'react';
import Header from './Header';
import InputForm from './InputForm';
import ProcessingRelay from './ProcessingRelay';
import ResultDisplay from './ResultDisplay';
import ErrorDisplay from './ErrorDisplay';
import LimitReached from './LimitReached';
import SettingsModal from './SettingsModal';
import ShowcaseModal from './ShowcaseModal';
import QuestioningForm from './QuestioningForm';
import OnboardingGuide from './OnboardingGuide';
import HistoryPanel from './HistoryPanel';
import { useUsage } from '../hooks/useUsage';
import { usePromptLibrary } from '../hooks/usePromptLibrary';
import { AlchemyState, AppStatus, AlchemyStage, OutputType, UserPlan, ChainStep } from '../types';
import { DEFAULT_SUBTYPE, ASPECT_RATIOS } from '../constants';
import { runAlchemyRelay } from '../services/alchemyRelay';
import { generateQuestions } from '../services/questionService';
import { generateImage } from '../services/geminiService';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const ONBOARDING_KEY = 'asai_onboarding_complete';

interface AlchemyChamberProps {
  onGoHome: () => void;
}

const AlchemyChamber: React.FC<AlchemyChamberProps> = ({ onGoHome }) => {
  const usage = useUsage();
  const library = usePromptLibrary();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isShowcaseOpen, setIsShowcaseOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [showToast, setShowToast] = useState<string | null>(null);
  
  const initialState: AlchemyState = {
    status: AppStatus.INPUT,
    currentStage: AlchemyStage.IDLE,
    outputType: OutputType.IMAGE,
    subType: DEFAULT_SUBTYPE[OutputType.IMAGE],
    customDetails: '',
    originalDetails: '',
    finalPrompts: [],
    questions: [],
    answers: [],
    aspectRatio: ASPECT_RATIOS[0],
    negativePrompt: '',
    creativity: 0.7,
    isChained: false,
    chainSteps: [{ id: Date.now(), details: '' }],
    generatedImageUrl: undefined,
  };

  const [state, setState] = useState<AlchemyState>(initialState);

  useEffect(() => {
    // Check if onboarding has been completed
    const onboardingComplete = localStorage.getItem(ONBOARDING_KEY);
    if (!onboardingComplete) {
      setIsGuideOpen(true);
    }
  }, []);

  // STRIPE SUCCESS LISTENER
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const status = params.get('status');
    const plan = params.get('plan');

    if (status === 'success' && plan) {
      if (plan === 'pro') usage.setPlan(UserPlan.PRO);
      if (plan === 'plus') usage.setPlan(UserPlan.PLUS);
      
      window.history.replaceState({}, document.title, "/");
      
      setShowToast(plan.toUpperCase());
      setTimeout(() => setShowToast(null), 5000);
    }
  }, [usage]);

  const handleCloseGuide = () => {
    localStorage.setItem(ONBOARDING_KEY, 'true');
    setIsGuideOpen(false);
  };

  const handleReset = () => {
    setState({
      ...initialState,
      outputType: state.outputType,
      subType: state.subType,
    });
  };

  const handleApplyRemix = (remixIdea: string) => {
    setState(prev => ({
      ...initialState,
      outputType: prev.outputType,
      subType: prev.subType,
      customDetails: `${remixIdea}\n\n---- Original Idea ----\n${prev.originalDetails}`,
    }));
  };

  const handleUseOriginalIdea = (originalDetails: string) => {
    setState(prev => ({
      ...initialState,
      outputType: prev.outputType,
      subType: prev.subType,
      customDetails: originalDetails,
    }));
  };
  
  const handleUseShowcasePrompt = (type: OutputType, style: string, details: string) => {
      setState(prev => ({
        ...initialState,
        outputType: type,
        subType: style,
        customDetails: details,
      }));
      setIsShowcaseOpen(false);
  };

  const handleSavePrompt = () => {
    const promptToSave = state.finalPrompts[0];
    if (promptToSave && !library.isSaved(promptToSave)) {
      library.addPrompt(promptToSave, state.originalDetails);
    }
  };

  const runFullAlchemy = async (details: string, answers: string[]) => {
    try {
      const promptResult = await runAlchemyRelay(
        state.outputType,
        state.subType,
        details,
        answers,
        usage.plan,
        (stage) => setState(prev => ({ ...prev, currentStage: stage })),
        {
            aspectRatio: state.aspectRatio,
            negativePrompt: state.negativePrompt,
            creativity: state.creativity,
        }
      );

      if (state.outputType === OutputType.IMAGE) {
        // Safeguard: Ensure only PLUS users can generate images
        if (usage.plan !== UserPlan.PLUS) {
          setState(prev => ({
            ...prev,
            status: AppStatus.ERROR,
            error: 'Image generation is exclusive to the MASTER vessel. Please upgrade to unlock this feature.'
          }));
          return;
        }

        setState(prev => ({ ...prev, currentStage: AlchemyStage.GENERATING_IMAGE }));
        const imageBase64 = await generateImage(promptResult, state.aspectRatio);
        const imageUrl = `data:image/png;base64,${imageBase64}`;
        setState(prev => ({
          ...prev,
          status: AppStatus.RESULT,
          finalPrompts: [promptResult],
          generatedImageUrl: imageUrl,
        }));
      } else {
        setState(prev => ({
          ...prev,
          status: AppStatus.RESULT,
          finalPrompts: [promptResult],
        }));
      }

      usage.recordGeneration();
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        status: AppStatus.ERROR,
        error: err.message || 'The transmutation failed unexpectedly.'
      }));
    }
  };

  const handleSubmit = async () => {
    if (!usage.canGenerate()) {
      setState(prev => ({ ...prev, status: AppStatus.LIMIT_REACHED }));
      return;
    }
    
    let currentInput = state.customDetails;
    if (state.isChained) {
        currentInput = state.chainSteps
            .map((step, index) => `Step ${index + 1}: ${step.details}`)
            .join('\n');
    }

    setState(prev => ({ 
      ...prev, 
      status: AppStatus.PROCESSING,
      originalDetails: currentInput,
      questions: [],
      answers: [],
      generatedImageUrl: undefined
    }));

    if (usage.plan === UserPlan.PRO || usage.plan === UserPlan.PLUS) {
      try {
        const questions = await generateQuestions(state.outputType, state.subType, currentInput);
        setState(prev => ({ ...prev, status: AppStatus.QUESTIONING, questions }));
      } catch (err: any) {
        console.error("Failed to generate questions, proceeding without them.", err);
        await runFullAlchemy(currentInput, []);
      }
    } else {
      await runFullAlchemy(currentInput, []);
    }
  };

  const handleAnswersSubmit = async (answers: string[]) => {
    setState(prev => ({ ...prev, status: AppStatus.PROCESSING, answers }));
    await runFullAlchemy(state.originalDetails, answers);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col pt-16">
      <Header 
        onGoHome={onGoHome} 
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenShowcase={() => setIsShowcaseOpen(true)}
        onOpenGuide={() => setIsGuideOpen(true)}
        onOpenLibrary={() => setIsHistoryOpen(true)}
      />
      
      <AnimatePresence>
        {isGuideOpen && <OnboardingGuide onClose={handleCloseGuide} />}
      </AnimatePresence>

      <HistoryPanel
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        library={library.library}
        onDeletePrompt={library.deletePrompt}
        onUsePrompt={handleUseOriginalIdea}
      />

      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-[200] w-full max-w-sm"
          >
            <div className="mx-4 bg-zinc-900 border border-green-500/30 rounded-2xl p-4 flex items-center gap-4 shadow-2xl backdrop-blur-xl">
              <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-white font-black text-xs tracking-widest uppercase">TRANSMUTATION SUCCESS</p>
                <p className="text-zinc-400 text-[10px] font-bold uppercase">Your {showToast} vessel is now active</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-12">
        {state.status === AppStatus.INPUT && (
          <InputForm
            state={state}
            setState={setState}
            onSubmit={handleSubmit}
          />
        )}

        {state.status === AppStatus.PROCESSING && (
          <ProcessingRelay 
            stage={state.currentStage}
            outputType={state.outputType}
            subType={state.subType}
            originalDetails={state.originalDetails}
          />
        )}

        {state.status === AppStatus.QUESTIONING && (
          <QuestioningForm
            questions={state.questions}
            onSubmit={handleAnswersSubmit}
          />
        )}

        {state.status === AppStatus.RESULT && (
          <ResultDisplay 
            prompt={state.finalPrompts[0] || ''} 
            originalDetails={state.originalDetails}
            outputType={state.outputType}
            generatedImageUrl={state.generatedImageUrl}
            onReset={handleReset} 
            onApplyRemix={handleApplyRemix}
            onOpenSettings={() => setIsSettingsOpen(true)}
            onSavePrompt={handleSavePrompt}
            isPromptSaved={library.isSaved(state.finalPrompts[0] || '')}
          />
        )}

        {state.status === AppStatus.LIMIT_REACHED && (
          <LimitReached plan={usage.plan} />
        )}

        {state.status === AppStatus.ERROR && (
          <ErrorDisplay 
            message={state.error || 'Unknown error'} 
            onReset={handleReset} 
          />
        )}
      </main>

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)}
        usage={usage}
      />
      <ShowcaseModal
        isOpen={isShowcaseOpen}
        onClose={() => setIsShowcaseOpen(false)}
        onUsePrompt={handleUseShowcasePrompt}
        plan={usage.plan}
      />
    </div>
  );
};

export default AlchemyChamber;