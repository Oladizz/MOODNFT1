import React, { useState, useCallback, useEffect } from 'react';
import { COLOR_PALETTES, ART_STYLES } from '../constants';
import { generateImagePrompt } from '../services/geminiService';

interface CustomMoodModalProps {
  onClose: () => void;
  onGenerate: (data: { moodName: string; prompt: string }) => void;
}

const CustomMoodModal: React.FC<CustomMoodModalProps> = ({ onClose, onGenerate }) => {
  const [moodName, setMoodName] = useState('');
  const [prompt, setPrompt] = useState('');
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleEnhancePrompt = useCallback(async () => {
    if (!prompt.trim()) {
      setError("Please describe your mood first.");
      return;
    }
    setIsEnhancing(true);
    setError(null);
    try {
      const randomColor = COLOR_PALETTES[Math.floor(Math.random() * COLOR_PALETTES.length)].name;
      const randomStyle = ART_STYLES[Math.floor(Math.random() * ART_STYLES.length)].name;
      const enhancedPrompt = await generateImagePrompt(prompt, randomColor, randomStyle);
      setPrompt(enhancedPrompt);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to enhance prompt. Please try again.';
      setError(errorMessage);
    } finally {
      setIsEnhancing(false);
    }
  }, [prompt]);
  
  const handleGenerateClick = () => {
    if (!moodName.trim() || !prompt.trim()) {
        setError("Please provide a mood name and a description or prompt.");
        return;
    }
    onGenerate({ moodName, prompt });
  };
  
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
      aria-labelledby="custom-mood-title"
    >
      <div 
        className="glass-effect rounded-2xl shadow-2xl w-full max-w-lg m-4 p-8 relative"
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

        <h3 id="custom-mood-title" className="text-2xl font-bold text-white font-display text-center">Create Your Own Mood</h3>
        <p className="text-gray-400 mt-2 mb-6 text-center">Define your unique feeling and let the AI bring it to life.</p>
        
        <div className="space-y-4 text-left">
            <div>
                <label htmlFor="moodName" className="font-semibold text-sm text-cyan-300 block mb-1">Mood Name</label>
                <input
                    id="moodName"
                    type="text"
                    value={moodName}
                    onChange={(e) => setMoodName(e.target.value)}
                    placeholder="e.g., 'Creative Flow' or 'Midnight Contemplation'"
                    className="w-full p-2 bg-slate-800 border border-slate-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-200"
                    aria-label="Enter your custom mood name"
                />
            </div>
            <div>
                <label htmlFor="prompt" className="font-semibold text-sm text-cyan-300 block mb-1">Inspiration / Prompt</label>
                <textarea
                    id="prompt"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe your feeling, a scene, or a concept. For a better result, click 'AI Enhance Prompt' after writing your idea."
                    className="w-full p-2 bg-slate-800 border border-slate-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-200 resize-none"
                    rows={4}
                    aria-label="Enter your inspiration or a detailed prompt"
                />
            </div>
        </div>

        {error && <p className="text-sm text-red-400 mt-3 text-center" role="alert">{error}</p>}
        
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
                onClick={handleEnhancePrompt}
                disabled={isEnhancing || !prompt.trim()}
                className="w-full font-bold py-2.5 px-6 rounded-lg bg-transparent text-cyan-300 border border-cyan-600 hover:bg-cyan-900/50 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 font-display flex items-center justify-center gap-2"
            >
                 {isEnhancing ? (
                    <>
                        <div className="w-4 h-4 border-2 border-dashed rounded-full animate-spin border-cyan-400"></div>
                        ENHANCING...
                    </>
                ) : (
                    <>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
                        AI ENHANCE PROMPT
                    </>
                )}
            </button>
            <button
                onClick={handleGenerateClick}
                disabled={!moodName.trim() || !prompt.trim() || isEnhancing}
                className="w-full font-bold py-2.5 px-6 rounded-lg bg-cyan-500 hover:bg-cyan-600 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/20 disabled:bg-slate-700 disabled:text-gray-400 disabled:cursor-not-allowed disabled:scale-100 font-display tracking-wider"
            >
                GENERATE NFT
            </button>
        </div>
      </div>
    </div>
  );
};
export default CustomMoodModal;