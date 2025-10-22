import React, { useState, useEffect, useCallback } from 'react';
import { NftData } from '../types';
import { MOODS } from '../constants';
import LoadingState from '../LoadingState';
import NftDisplay from '../NftDisplay';
import { generateImage } from '../services/geminiService';

type Mood = (typeof MOODS)[0];

interface GenerationModalProps {
  selectedMood: Mood;
  initialPrompt: string;
  creatorAddress: string;
  onClose: () => void;
  onNftGenerated: (nft: NftData) => void;
}

const addWatermark = (imageUrl: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return reject(new Error('Could not get canvas context'));
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      const size = Math.floor(img.width / 20);
      const padding = Math.floor(img.width / 25);
      const x = canvas.width - size / 2 - padding;
      const y = canvas.height - size / 2 - padding;

      ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.beginPath();
      ctx.arc(x, y, size/2, 0, 2 * Math.PI);
      ctx.fill();

      ctx.font = `bold ${size * 0.7}px "Chakra Petch"`;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('M', x, y);
      
      resolve(canvas.toDataURL('image/png'));
    };

    img.onerror = (error) => {
      console.error("Image loading error for watermarking:", error);
      reject(new Error('Failed to load image for watermarking.'));
    };

    img.src = imageUrl;
  });
};


const GenerationModal: React.FC<GenerationModalProps> = ({ selectedMood, initialPrompt, creatorAddress, onClose, onNftGenerated }) => {
  const [nftData, setNftData] = useState<NftData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setNftData(null);

    try {
      if (!selectedMood) throw new Error("No mood selected.");
      if (!initialPrompt) throw new Error("Prompt is empty.");
      if (!creatorAddress) throw new Error("Creator address is missing.");
      
      const imageUrl = await generateImage(initialPrompt);
      const watermarkedImageUrl = await addWatermark(imageUrl);
      
      const newNft: NftData = { 
        id: crypto.randomUUID(),
        tokenId: Math.random().toString(16).substring(2, 10).toUpperCase(),
        imageUrl: watermarkedImageUrl,
        prompt: initialPrompt, 
        moodId: selectedMood.id,
        moodName: selectedMood.name,
        createdAt: new Date().toISOString(),
        creatorAddress,
      };
      setNftData(newNft);
      onNftGenerated(newNft);

    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred during image generation. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  }, [selectedMood, initialPrompt, creatorAddress, onNftGenerated]);

  useEffect(() => {
    handleGenerate();
  }, [handleGenerate]);
  
  const handleNftUpdate = (updatedNft: NftData) => {
    setNftData(updatedNft);
    onNftGenerated(updatedNft);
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
    >
      <div 
        className="glass-effect rounded-2xl w-full max-w-lg m-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="min-h-[400px] flex flex-col items-center justify-center">
            {isLoading ? (
              <LoadingState />
            ) : error ? (
              <div className="text-center text-red-300 animate-fade-in flex flex-col items-center max-w-md">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <h3 className="text-xl font-bold mb-2 font-display">Creation Failed</h3>
                <p className="text-sm px-4">{error}</p>
                <div className="mt-6 flex gap-4 w-full">
                    <button 
                        onClick={onClose} 
                        className="w-full text-sm font-bold py-2.5 px-4 rounded-lg bg-transparent text-cyan-300 border border-cyan-600 hover:bg-cyan-900/50 transition-colors font-display"
                    >
                        CLOSE
                    </button>
                    <button 
                        onClick={handleGenerate} 
                        className="w-full text-sm font-bold py-2.5 px-4 rounded-lg bg-cyan-600 hover:bg-cyan-500 transition-colors font-display"
                    >
                        TRY AGAIN
                    </button>
                </div>
              </div>
            ) : nftData ? (
              <NftDisplay nftData={nftData} onUpdate={handleNftUpdate} />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenerationModal;