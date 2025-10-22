import React, { useState, useCallback } from 'react';
import { NftData, Page } from '../types';
import { generateFusedImagePrompt, generateImage } from '../services/geminiService';
import { FUSION_UNLOCK_COUNT } from '../constants';
import NftDisplay from '../NftDisplay';
import LoadingState from '../LoadingState';

interface FusionPageProps {
  galleryItems: NftData[];
  onNavigate: (page: Page) => void;
  onNftGenerated: (nft: NftData) => void;
  creatorAddress: string | null;
}

const addWatermark = (imageUrl: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return reject(new Error('Could not get canvas context'));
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
    img.onerror = (e) => reject(new Error('Failed to load image for watermarking.'));
    img.src = imageUrl;
  });
};

const FusionPage: React.FC<FusionPageProps> = ({ galleryItems, onNavigate, onNftGenerated, creatorAddress }) => {
  const [selectedNfts, setSelectedNfts] = useState<NftData[]>([]);
  const [stage, setStage] = useState<'SELECT' | 'FUSING' | 'RESULT'>('SELECT');
  const [fusedNft, setFusedNft] = useState<NftData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleToggleSelect = (nft: NftData) => {
    setSelectedNfts(prev => {
      const isSelected = prev.some(item => item.id === nft.id);
      if (isSelected) {
        return prev.filter(item => item.id !== nft.id);
      }
      if (prev.length < 4) {
        return [...prev, nft];
      }
      return prev;
    });
  };
  
  const handleFuse = useCallback(async () => {
    if (selectedNfts.length < 2 || !creatorAddress) return;
    setStage('FUSING');
    setError(null);

    try {
      const prompts = selectedNfts.map(nft => nft.prompt);
      const fusedPrompt = await generateFusedImagePrompt(prompts);
      const newImageUrl = await generateImage(fusedPrompt);
      const watermarkedImageUrl = await addWatermark(newImageUrl);
      
      const newNft: NftData = {
        id: crypto.randomUUID(),
        tokenId: 'FUSED' + Math.random().toString(16).substring(2, 8).toUpperCase(),
        imageUrl: watermarkedImageUrl,
        prompt: fusedPrompt,
        moodId: 'FUSED',
        moodName: 'Fused Creation',
        createdAt: new Date().toISOString(),
        creatorAddress: creatorAddress,
      };
      
      setFusedNft(newNft);
      onNftGenerated(newNft); // Add to main gallery state
      setStage('RESULT');

    } catch(err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred during fusion.';
      setError(errorMessage);
      setStage('SELECT'); // Go back to selection on error
    }

  }, [selectedNfts, creatorAddress, onNftGenerated]);

  const handleReset = () => {
    setSelectedNfts([]);
    setFusedNft(null);
    setError(null);
    setStage('SELECT');
  };
  
  const FusingAnimation = () => {
    const animationDuration = 2500; // in ms
    const orbitDistance = '140px';
    const nftSize = 'w-20 h-20';
    const particleCount = 20;

    return (
        <div className="w-full h-full flex flex-col items-center justify-center animate-fade-in overflow-hidden">
            <div 
                className="relative w-80 h-80 mb-8 animate-screen-shake"
                style={{ animationDelay: `${animationDuration - 100}ms` }}
            >
                {/* Impact Visuals */}
                <div 
                    className="absolute inset-0 m-auto w-2 h-2 rounded-full bg-cyan-300 animate-impact-flash" 
                    style={{ animationDelay: `${animationDuration}ms` }}
                />
                <div 
                    className="absolute inset-0 m-auto w-2 h-2 rounded-full border-2 border-cyan-300 animate-shockwave"
                    style={{ animationDelay: `${animationDuration}ms` }}
                />
                 <div 
                    className="absolute inset-0 m-auto w-2 h-2 rounded-full border border-cyan-300/80 animate-shockwave"
                    style={{ animationDelay: `${animationDuration + 150}ms` }}
                />

                {/* Particles */}
                {[...Array(particleCount)].map((_, i) => {
                    const angle = (360 / particleCount) * i + (Math.random() - 0.5) * 20;
                    const distance = 50 + Math.random() * 100;
                    return (
                        <div
                            key={i}
                            className="absolute left-1/2 top-1/2 w-1.5 h-1.5 bg-cyan-300 rounded-full animate-particle-burst"
                            style={{
                                transform: `rotate(${angle}deg) translateX(${distance}px)`,
                                animationDelay: `${animationDuration}ms`
                            }}
                        />
                    );
                })}

                {/* Orbiting NFTs */}
                {selectedNfts.map((nft, index) => {
                    const initialRotation = (360 / selectedNfts.length) * index;
                    const spinDuration = 2000 + Math.random() * 500;
                    const spinDirection = index % 2 === 0 ? 'normal' : 'reverse';

                    return (
                        <div 
                            key={nft.id}
                            className="absolute inset-0 animate-fuse-spin"
                            style={{ 
                                animationDuration: `${spinDuration}ms`,
                                animationDirection: spinDirection,
                                transform: `rotate(${initialRotation}deg)`
                            }}
                        >
                            <img
                                src={nft.imageUrl}
                                className={`absolute left-1/2 top-1/2 -mt-10 -ml-10 ${nftSize} object-cover rounded-lg animate-orbit-decay`}
                                style={{ 
                                  animationDuration: `${animationDuration}ms` 
                                }}
                                alt="Selected NFT"
                            />
                        </div>
                    );
                })}
            </div>

            <style>{`
                @keyframes fuse-spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                .animate-fuse-spin {
                    animation-name: fuse-spin;
                    animation-timing-function: linear;
                    animation-iteration-count: infinite;
                }

                @keyframes orbit-decay {
                    0% { transform: translateX(${orbitDistance}) scale(1) rotate(0deg); opacity: 1; filter: brightness(1); box-shadow: 0 0 0px #67e8f9; }
                    70% { filter: brightness(1.2); box-shadow: 0 0 10px #67e8f9; }
                    99% { transform: translateX(0px) scale(0) rotate(-720deg); opacity: 1; filter: brightness(2); }
                    100% { transform: translateX(0px) scale(0) rotate(-720deg); opacity: 0; }
                }
                .animate-orbit-decay {
                    animation-name: orbit-decay;
                    animation-timing-function: cubic-bezier(0.6, 0.04, 0.98, 0.335);
                    animation-fill-mode: forwards;
                }

                @keyframes impact-flash {
                    0% { transform: scale(1); opacity: 1; filter: blur(0px); }
                    100% { transform: scale(60); opacity: 0; filter: blur(10px); }
                }
                .animate-impact-flash {
                    animation-name: impact-flash;
                    animation-duration: 400ms;
                    animation-timing-function: ease-out;
                    animation-fill-mode: forwards;
                }

                @keyframes shockwave {
                    0% { transform: scale(1); opacity: 0.8; }
                    100% { transform: scale(40); opacity: 0; border-width: 1px; }
                }
                .animate-shockwave {
                    animation-name: shockwave;
                    animation-duration: 600ms;
                    animation-timing-function: ease-out;
                    animation-fill-mode: forwards;
                }
                
                @keyframes screen-shake {
                    0%, 100% { transform: translate(0, 0); }
                    10%, 30%, 50%, 70%, 90% { transform: translate(-2px, 2px); }
                    20%, 40%, 60%, 80% { transform: translate(2px, -2px); }
                }
                .animate-screen-shake {
                    animation-name: screen-shake;
                    animation-duration: 300ms;
                    animation-timing-function: ease-in-out;
                    animation-fill-mode: forwards;
                    animation-play-state: paused;
                }
                .animate-screen-shake[style*="animation-delay"] {
                    animation-play-state: running;
                }

                @keyframes particle-burst {
                    0% { transform: scale(1) translate(0, 0); opacity: 1; }
                    100% { transform: scale(0) translate(var(--tx, 0), var(--ty, 0)); opacity: 0; }
                }
                .animate-particle-burst {
                    animation-name: particle-burst;
                    animation-duration: 800ms;
                    animation-timing-function: cubic-bezier(0.1, 0.8, 0.7, 1.0);
                    animation-fill-mode: forwards;
                    /* Base transform is set via inline style for direction */
                }

            `}</style>
            
            <div 
                className="animate-fade-in" 
                style={{ animationDelay: `${animationDuration + 500}ms` }}
            >
                <LoadingState />
            </div>
        </div>
    );
  };
  
  if (galleryItems.length < FUSION_UNLOCK_COUNT) {
    return (
      <div className="text-center text-gray-400 flex flex-col items-center justify-center h-full animate-fade-in">
        <h2 className="mt-6 text-2xl font-bold font-display">Fusion Chamber Locked</h2>
        <p className="mt-2 max-w-md mx-auto">You need to mint at least {FUSION_UNLOCK_COUNT} MoodNFTs to unlock the ability to fuse them. Keep creating!</p>
        <p className="mt-2 text-lg font-bold">{galleryItems.length} / {FUSION_UNLOCK_COUNT} minted</p>
        <button 
          onClick={() => onNavigate('PROFILE')}
          className="mt-6 text-base font-bold py-2.5 px-6 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-all duration-300 font-display"
        >
          Back to Profile
        </button>
      </div>
    );
  }

  if (stage === 'FUSING') {
    return <FusingAnimation />;
  }

  if (stage === 'RESULT' && fusedNft) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center animate-fade-in p-4">
        <h2 className="text-3xl font-bold mb-6 text-center font-display">Fusion Complete!</h2>
        <NftDisplay nftData={fusedNft} />
        <div className="mt-6 flex gap-4 w-full max-w-md">
            <button onClick={handleReset} className="w-full font-bold py-2 px-4 rounded-lg bg-slate-700 hover:bg-slate-600 transition-colors font-display">
                FUSE AGAIN
            </button>
            <button onClick={() => onNavigate('GALLERY')} className="w-full font-bold py-2 px-4 rounded-lg bg-cyan-600 hover:bg-cyan-500 transition-colors font-display">
                VIEW IN GALLERY
            </button>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full h-full flex flex-col animate-fade-in">
        <header className="p-4 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center space-x-3">
                <button onClick={() => onNavigate('PROFILE')} className="p-2 rounded-full hover:bg-white/10 transition-colors" aria-label="Back to Profile">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                </button>
                <div>
                    <h2 className="text-xl font-bold font-display">Mood Fusion Chamber</h2>
                    <p className="text-sm text-gray-400">Select 2 to 4 NFTs to combine</p>
                </div>
            </div>
        </header>
        
        <div className="flex-1 flex flex-col lg:flex-row gap-4 p-4 overflow-hidden">
            <div className="lg:w-1/3 flex-shrink-0 flex flex-col glass-effect p-4 rounded-xl">
                <h3 className="font-bold font-display text-lg text-center mb-4">Fusion Slots</h3>
                <div className="grid grid-cols-2 gap-3 flex-1">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="w-full aspect-square bg-slate-900/50 rounded-lg border-2 border-dashed border-slate-700 flex items-center justify-center">
                            {selectedNfts[i] ? (
                                <img src={selectedNfts[i].imageUrl} alt="Selected NFT" className="w-full h-full object-cover rounded-md"/>
                            ) : (
                                <span className="text-slate-600 font-bold text-3xl">?</span>
                            )}
                        </div>
                    ))}
                </div>
                {error && <p className="text-sm text-red-400 mt-3 text-center" role="alert">{error}</p>}
                <button 
                    onClick={handleFuse} 
                    disabled={selectedNfts.length < 2}
                    className="w-full mt-4 font-bold py-3 px-6 rounded-lg bg-purple-600 hover:bg-purple-500 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/20 disabled:bg-slate-700 disabled:text-gray-400 disabled:cursor-not-allowed disabled:scale-100 font-display tracking-wider flex items-center justify-center gap-2"
                >
                    FUSE ({selectedNfts.length}/4)
                </button>
            </div>
            
            <div className="flex-1 overflow-y-auto custom-scrollbar p-1">
                 <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {galleryItems.map(item => {
                        const isSelected = selectedNfts.some(sn => sn.id === item.id);
                        return (
                            <button key={item.id} onClick={() => handleToggleSelect(item)} className={`aspect-square rounded-lg overflow-hidden relative group border-2 transition-all duration-200 ${isSelected ? 'border-cyan-400 scale-95' : 'border-transparent hover:border-cyan-400/50'}`}>
                                <img src={item.imageUrl} alt={item.moodName} className="w-full h-full object-cover"/>
                                {isSelected && (
                                    <div className="absolute inset-0 bg-cyan-900/70 flex items-center justify-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-300" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                )}
                            </button>
                        )
                    })}
                </div>
            </div>
        </div>
    </div>
  );
};

export default FusionPage;