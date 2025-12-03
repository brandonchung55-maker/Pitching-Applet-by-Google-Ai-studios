import React from 'react';
import { PitchData } from '../types';
import { Quote, Target, Zap, AlertTriangle } from 'lucide-react';

interface DeckSlideProps {
  section: keyof PitchData;
  data: PitchData;
}

const DeckSlide: React.FC<DeckSlideProps> = ({ section, data }) => {
  const getIcon = () => {
    switch (section) {
      case 'intro': return <Quote className="w-12 h-12 text-blue-500 mb-6" />;
      case 'rationale': return <Target className="w-12 h-12 text-green-500 mb-6" />;
      case 'methods': return <Zap className="w-12 h-12 text-yellow-500 mb-6" />;
      case 'cautions': return <AlertTriangle className="w-12 h-12 text-red-500 mb-6" />;
      default: return null;
    }
  };

  const getTitle = () => {
    switch (section) {
      case 'intro': return 'Introduction';
      case 'rationale': return 'Live Market Rationale';
      case 'methods': return 'Execution Methods';
      case 'cautions': return 'Critical Cautions';
      default: return '';
    }
  };

  const getContent = () => {
    const content = data[section];
    if (typeof content === 'string') return content;
    return '';
  };

  return (
    <div className="flex-1 flex flex-col justify-center p-12 max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="mb-2 uppercase tracking-widest text-xs font-bold text-white/40">
        Pitch Deck / {getTitle()}
      </div>
      
      {getIcon()}
      
      <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight text-white">
        {section === 'intro' ? data.title : getTitle()}
      </h2>
      
      <div className="prose prose-xl prose-invert text-gray-300 font-light leading-relaxed">
        <p>{getContent()}</p>
      </div>

      {section === 'rationale' && (
        <div className="mt-8 p-4 border-l-2 border-brand-500 bg-brand-500/10 text-sm text-brand-200">
          <strong className="block text-brand-400 mb-1">LIVE INSIGHT</strong>
          Analysis based on current market dynamics and user behavior patterns aligned with real-world constraints.
        </div>
      )}
    </div>
  );
};

export default DeckSlide;