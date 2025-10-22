import React, { useState, useEffect, useRef } from 'react';
import { NftData } from '../types';
import { MOODS, ICONS } from '../constants';
import GenerationModal from '../components/GenerationModal';
import MoodDetailModal from '../components/MoodDetailModal';
import CustomMoodModal from '../components/CustomMoodModal';

interface HomePageProps {
  onNftGenerated: (nft: NftData) => void;
  isLoggedIn: boolean;
  onConnectWallet: () => void;
  walletAddress: string | null;
  lastMintTimestamp: number | null;
}
type Mood = (typeof MOODS)[0];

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

const CooldownTimer: React.FC<{ lastMintTimestamp: number }> = ({ lastMintTimestamp }) => {
    const MINT_COOLDOWN = 24 * 60 * 60 * 1000;
    const [timeLeft, setTimeLeft] = useState(lastMintTimestamp + MINT_COOLDOWN - Date.now());

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(lastMintTimestamp + MINT_COOLDOWN - Date.now());
        }, 1000);

        return () => clearInterval(timer);
    }, [lastMintTimestamp, MINT_COOLDOWN]);

    const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((timeLeft / 1000 / 60) % 60);
    const seconds = Math.floor((timeLeft / 1000) % 60);
    
    if (timeLeft <= 0) return null;

    return (
        <div className="text-center">
            <h3 className="text-xl font-bold text-cyan-400 font-display">Mint Cooldown</h3>
            <p className="text-gray-400 mt-2">You've already minted today. Your next mood awaits in:</p>
            <div className="text-3xl font-mono font-bold text-white mt-4">
                <span>{String(hours).padStart(2, '0')}:</span>
                <span>{String(minutes).padStart(2, '0')}:</span>
                <span>{String(seconds).padStart(2, '0')}</span>
            </div>
        </div>
    );
};

const HomePage: React.FC<HomePageProps> = ({ onNftGenerated, isLoggedIn, onConnectWallet, walletAddress, lastMintTimestamp }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatingMood, setGeneratingMood] = useState<Mood | null>(null);
  const [promptForGeneration, setPromptForGeneration] = useState<string>('');
  
  const [isMoodDetailOpen, setIsMoodDetailOpen] = useState(false);
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [isCustomMoodOpen, setIsCustomMoodOpen] = useState(false);

  const moodCarouselRef = useRef<HTMLDivElement>(null);
  const [hoveredMood, setHoveredMood] = useState<Mood | null>(MOODS[0]);

  const MINT_COOLDOWN = 24 * 60 * 60 * 1000;
  const canMint = !lastMintTimestamp || (Date.now() - lastMintTimestamp > MINT_COOLDOWN);
  
  const handleMoodSelect = (mood: Mood) => {
    if (mood.id === 'CUSTOM') {
      setIsCustomMoodOpen(true);
    } else {
      setSelectedMood(mood);
      setIsMoodDetailOpen(true);
    }
  };

  const handleGenerateRequest = (prompt: string) => {
    if (!selectedMood) return;
    setIsMoodDetailOpen(false);
    setGeneratingMood(selectedMood);
    setPromptForGeneration(prompt);
    setIsGenerating(true);
  };
  
  const handleCustomGenerateRequest = ({ moodName, prompt }: { moodName: string; prompt: string }) => {
    setIsCustomMoodOpen(false);
    const customMood: Mood = {
      id: 'CUSTOM',
      name: moodName,
      prompt: prompt,
      iconId: 'CUSTOM_TEXT',
    };
    setGeneratingMood(customMood);
    setPromptForGeneration(prompt);
    setIsGenerating(true);
  };

  const handleGenerationComplete = (nft: NftData) => {
    onNftGenerated(nft);
    setIsGenerating(false);
    setGeneratingMood(null);
    setSelectedMood(null);
  };

  const handleGenerationClose = () => {
    setIsGenerating(false);
    setGeneratingMood(null);
    setSelectedMood(null);
  }

  const scroll = (direction: 'left' | 'right') => {
    if (moodCarouselRef.current) {
        const scrollAmount = 300;
        moodCarouselRef.current.scrollBy({
            left: direction === 'left' ? -scrollAmount : scrollAmount,
            behavior: 'smooth'
        });
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center h-full animate-fade-in text-center">
      <div className="mb-10">
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-200 font-display tracking-wider">
          Immortalize Your Mood
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Mint a unique NFT each day to capture your emotional journey. What are you feeling right now?
        </p>
      </div>

      <div className="w-full max-w-4xl">
        {!isLoggedIn ? (
          <div className="flex flex-col items-center">
            <p className="mb-6 text-lg">Connect your wallet to begin your masterpiece.</p>
            <button
                onClick={onConnectWallet}
                className="font-bold py-3 px-8 rounded-lg bg-cyan-600 hover:bg-cyan-500 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/20 font-display tracking-wider"
            >
                CONNECT WALLET
            </button>
          </div>
        ) : canMint ? (
          <div className="w-full" onMouseLeave={() => setHoveredMood(MOODS[0])}>
            <h3 className="text-xl font-bold mb-6 font-display">Select a Mood</h3>
            <div className="relative">
                <button onClick={() => scroll('left')} className="absolute left-2 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-slate-800/60 hover:bg-slate-700 backdrop-blur-sm transition-all" aria-label="Scroll left">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                </button>
                <div ref={moodCarouselRef} className="flex space-x-4 overflow-x-auto pb-4 px-2 custom-scrollbar">
                {MOODS.map((mood) => (
                    <button
                        key={mood.id}
                        onClick={() => handleMoodSelect(mood)}
                        onMouseEnter={() => setHoveredMood(mood)}
                        className="flex-shrink-0 w-36 h-36 p-4 rounded-xl text-center transition-all duration-300 border-2 bg-slate-900 border-slate-700 hover:bg-slate-800 hover:border-cyan-400 flex flex-col items-center justify-center group hover:scale-105"
                    >
                        <MoodIcon iconId={mood.iconId} className="w-12 h-12 text-gray-300 group-hover:text-cyan-400 transition-colors" />
                        <p className="mt-2 text-sm font-semibold">{mood.name}</p>
                    </button>
                ))}
                </div>
                 <button onClick={() => scroll('right')} className="absolute right-2 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-slate-800/60 hover:bg-slate-700 backdrop-blur-sm transition-all" aria-label="Scroll right">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                 </button>
            </div>
            <div className="mt-4 min-h-[4em] text-cyan-200/80 italic text-sm transition-opacity duration-300 max-w-xl mx-auto">
              {hoveredMood && <p>"{hoveredMood.prompt}"</p>}
            </div>
          </div>
        ) : lastMintTimestamp && (
          <CooldownTimer lastMintTimestamp={lastMintTimestamp} />
        )}
      </div>

      {isMoodDetailOpen && selectedMood && (
        <MoodDetailModal
          mood={selectedMood}
          onClose={() => setIsMoodDetailOpen(false)}
          onGenerate={handleGenerateRequest}
        />
      )}
      
      {isCustomMoodOpen && (
          <CustomMoodModal
            onClose={() => setIsCustomMoodOpen(false)}
            onGenerate={handleCustomGenerateRequest}
          />
      )}

      {isGenerating && generatingMood && walletAddress && (
        <GenerationModal 
          selectedMood={generatingMood}
          initialPrompt={promptForGeneration}
          creatorAddress={walletAddress}
          onClose={handleGenerationClose}
          onNftGenerated={handleGenerationComplete}
        />
      )}
    </div>
  );
};

export default HomePage;