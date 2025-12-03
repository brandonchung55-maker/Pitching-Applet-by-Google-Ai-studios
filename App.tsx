import React, { useState } from 'react';
import InputForm from './components/InputForm';
import TaskTicker from './components/TaskTicker';
import DeckSlide from './components/DeckSlide';
import { PitchData } from './types';
import { generatePitch } from './services/geminiService';
import { ChevronLeft, ChevronRight, LayoutGrid, X } from 'lucide-react';

type ViewStep = 'INPUT' | 'DECK';
type SlideSection = 'intro' | 'rationale' | 'methods' | 'cautions';

const SECTIONS: SlideSection[] = ['intro', 'rationale', 'methods', 'cautions'];

const App: React.FC = () => {
  const [step, setStep] = useState<ViewStep>('INPUT');
  const [isLoading, setIsLoading] = useState(false);
  const [pitchData, setPitchData] = useState<PitchData | null>(null);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [showTicker, setShowTicker] = useState(false); // Mobile toggle for ticker

  const handleGenerate = async (topic: string) => {
    setIsLoading(true);
    try {
      const data = await generatePitch(topic);
      setPitchData(data);
      setStep('DECK');
      setCurrentSlideIndex(0);
      // Auto-show ticker on large screens, hide on small by default
      setShowTicker(window.innerWidth >= 768);
    } catch (error) {
      alert("Failed to generate pitch. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const nextSlide = () => {
    setCurrentSlideIndex(prev => Math.min(prev + 1, SECTIONS.length - 1));
  };

  const prevSlide = () => {
    setCurrentSlideIndex(prev => Math.max(prev - 1, 0));
  };

  if (step === 'INPUT') {
    return (
      <div className="min-h-screen bg-dark-bg text-dark-text font-sans selection:bg-brand-500/30">
        <InputForm onGenerate={handleGenerate} isLoading={isLoading} />
      </div>
    );
  }

  if (!pitchData) return null;

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text font-sans flex overflow-hidden relative selection:bg-brand-500/30">
      
      {/* Main Content Area */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ${showTicker ? 'md:mr-96' : ''}`}>
        
        {/* Top Nav */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-dark-bg/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setStep('INPUT')}
              className="text-dark-muted hover:text-white transition-colors text-sm font-mono"
            >
              ← NEW PITCH
            </button>
          </div>
          <div className="flex gap-2">
            {SECTIONS.map((section, idx) => (
              <div 
                key={section}
                className={`h-1 rounded-full transition-all duration-300 ${idx === currentSlideIndex ? 'w-8 bg-brand-500' : 'w-2 bg-white/20'}`}
              />
            ))}
          </div>
          <button 
            onClick={() => setShowTicker(!showTicker)}
            className="p-2 hover:bg-white/5 rounded-full transition-colors md:hidden"
          >
            {showTicker ? <X className="w-5 h-5" /> : <LayoutGrid className="w-5 h-5" />}
          </button>
          
           {/* Desktop Ticker Toggle (Visual indicator mostly) */}
           <div className="hidden md:block">
            <button 
                onClick={() => setShowTicker(!showTicker)}
                className={`text-xs font-mono px-3 py-1 border rounded-full transition-all ${showTicker ? 'bg-brand-500 border-brand-500 text-white' : 'border-white/20 text-dark-muted'}`}
            >
                {showTicker ? 'HIDE TASKS' : 'SHOW TASKS'}
            </button>
           </div>
        </header>

        {/* Slide Area */}
        <main className="flex-1 relative overflow-hidden flex flex-col">
          <div className="flex-1 flex overflow-y-auto">
             <DeckSlide section={SECTIONS[currentSlideIndex]} data={pitchData} />
          </div>

          {/* Navigation Controls */}
          <div className="p-6 md:p-12 flex justify-between items-center mt-auto">
            <button 
              onClick={prevSlide}
              disabled={currentSlideIndex === 0}
              className="flex items-center gap-2 text-dark-muted hover:text-white disabled:opacity-30 disabled:hover:text-dark-muted transition-colors group"
            >
              <div className="p-3 rounded-full border border-white/10 group-hover:border-white/30 transition-all">
                <ChevronLeft className="w-6 h-6" />
              </div>
              <span className="hidden md:inline font-mono text-sm">PREV</span>
            </button>

            <div className="text-white/20 font-mono text-sm">
              {currentSlideIndex + 1} / {SECTIONS.length}
            </div>

            <button 
              onClick={nextSlide}
              disabled={currentSlideIndex === SECTIONS.length - 1}
              className="flex items-center gap-2 text-dark-muted hover:text-white disabled:opacity-30 disabled:hover:text-dark-muted transition-colors group"
            >
              <span className="hidden md:inline font-mono text-sm">NEXT</span>
              <div className="p-3 rounded-full border border-white/10 group-hover:border-brand-500/50 group-hover:bg-brand-500/10 transition-all">
                <ChevronRight className="w-6 h-6" />
              </div>
            </button>
          </div>
        </main>
      </div>

      {/* Side Ticker Panel */}
      <div 
        className={`fixed md:absolute inset-y-0 right-0 w-full md:w-96 transform transition-transform duration-300 ease-in-out z-20 shadow-2xl ${showTicker ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <TaskTicker tasks={pitchData.tasks} />
      </div>

    </div>
  );
};

export default App;