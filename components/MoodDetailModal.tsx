import React, { useEffect, useState, useCallback } from 'react';
import { MOODS, ICONS, COLOR_PALETTES, ART_STYLES } from '../constants';
import { generateImagePrompt } from '../services/geminiService';

interface MoodDetailModalProps {
  mood: (typeof MOODS)[0];
  onClose: () => void;
  onGenerate: (prompt: string) => void;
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

const MoodDetailModal: React.FC<MoodDetailModalProps> = ({ mood, onClose, onGenerate }) => {
  const [prompt, setPrompt] = useState('');
  const [isLoadingPrompt, setIsLoadingPrompt] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPrompt = useCallback(async () => {
    setIsLoadingPrompt(true);
    setError(null);
    try {
      const randomColor = COLOR_PALETTES[Math.floor(Math.random() * COLOR_PALETTES.length)].name;
      const randomStyle = ART_STYLES[Math.floor(Math.random() * ART_STYLES.length)].name;
      const generatedPrompt = await generateImagePrompt(mood.prompt, randomColor, randomStyle);
      setPrompt(generatedPrompt);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate prompt. Please try again.';
      setError(errorMessage);
      console.error(err);
    } finally {
      setIsLoadingPrompt(false);
    }
  }, [mood.prompt]);

  useEffect(() => {
    fetchPrompt();
  }, [fetchPrompt]);
  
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
      aria-labelledby="mood-detail-title"
    >
      <div 
        className="glass-effect rounded-2xl shadow-2xl w-full max-w-md m-4 text-center p-8 relative"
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

        <MoodIcon iconId={mood.iconId} className="w-20 h-20 text-cyan-400 mx-auto" />
        
        <h3 id="mood-detail-title" className="text-2xl font-bold mt-4 text-white font-display">{mood.name}</h3>
        
        <div className="mt-4 w-full text-left bg-black/20 p-4 rounded-lg border border-slate-700">
          <p className="font-semibold text-sm text-cyan-300">Inspiration</p>
          <p className="text-gray-400 mt-1 text-sm">{mood.prompt}</p>
        </div>
        
        <div className="mt-6 w-full flex items-center justify-center min-h-[80px]">
          {isLoadingPrompt ? (
            <div className="flex items-center text-gray-400">
              <div className="w-6 h-6 border-2 border-dashed rounded-full animate-spin border-cyan-400"></div>
              <span className="ml-3">Generating unique art prompt...</span>
            </div>
          ) : error ? (
              <div className="text-center text-red-300 p-4 bg-red-900/50 rounded-lg border border-red-500/50 flex flex-col items-center w-full">
                  <div className="flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <p className="font-bold text-lg">Prompt Generation Failed</p>
                  </div>
                  <p className="text-sm mt-2 max-w-sm">{error}</p>
                  <button 
                      onClick={fetchPrompt} 
                      className="mt-4 px-5 py-2 text-sm font-bold rounded-lg bg-cyan-600 hover:bg-cyan-500 transition-colors text-white"
                  >
                      Try Again
                  </button>
              </div>
          ) : (
            <div className="text-center text-green-400 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <p className="font-semibold">Your unique art prompt is ready!</p>
            </div>
          )}
        </div>

        <button
          onClick={() => onGenerate(prompt)}
          disabled={isLoadingPrompt || !!error || !prompt.trim()}
          className="mt-6 text-base w-full font-bold py-3 px-8 rounded-lg bg-cyan-500 hover:bg-cyan-600 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/20 disabled:bg-slate-700 disabled:text-gray-400 disabled:cursor-not-allowed disabled:scale-100 font-display tracking-wider"
        >
          Generate NFT
        </button>
      </div>
    </div>
  );
};

export default MoodDetailModal;