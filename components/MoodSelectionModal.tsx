import React, { useEffect } from 'react';
import { MOODS, ICONS } from '../constants';

type Mood = (typeof MOODS)[0];

interface MoodSelectionModalProps {
  onClose: () => void;
  onMoodSelect: (mood: Mood) => void;
}

const MoodIcon: React.FC<{ iconId: string; className?: string }> = ({ iconId, className }) => {
  const iconPaths = ICONS[iconId];
  if (!iconPaths) return null;

  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="1.5" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      {iconPaths.map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
};

const MoodSelectionModal: React.FC<MoodSelectionModalProps> = ({ onClose, onMoodSelect }) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="mood-selection-title"
    >
      <div 
        className="glass-effect rounded-2xl shadow-2xl w-full max-w-2xl m-4 text-center p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        <h3 id="mood-selection-title" className="text-2xl font-bold text-white font-display">How are you feeling today?</h3>
        <p className="text-gray-400 mt-2 mb-6">Select a mood to serve as the inspiration for your daily art piece.</p>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4 max-h-[60vh] overflow-y-auto pr-2">
            {MOODS.map((mood) => (
                <button
                    key={mood.id}
                    onClick={() => onMoodSelect(mood)}
                    className="p-3 rounded-xl text-center transition-all duration-300 border-2 bg-slate-900 border-slate-700 hover:bg-slate-800 hover:border-cyan-400 flex flex-col items-center justify-center aspect-square group hover:scale-105"
                    aria-label={`Select ${mood.name} mood`}
                >
                    <MoodIcon iconId={mood.iconId} className="w-10 h-10 text-gray-300 group-hover:text-cyan-400 transition-colors" />
                    <p className="mt-2 text-sm font-semibold">{mood.name}</p>
                </button>
            ))}
        </div>

      </div>
    </div>
  );
};

export default MoodSelectionModal;