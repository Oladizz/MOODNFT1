
import React, { useState } from 'react';
import { NftData } from '../types';
import { generateCommunityChat } from '../services/geminiService';
import { STICKERS } from '../constants';

interface CommunityVibeProps {
  galleryItems: NftData[];
  onBack: () => void;
}

type ChatMessage = {
  username: string;
  text: string;
  stickerId?: string;
};

const hashCode = (str: string): number => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0; // Convert to 32bit integer
  }
  return hash;
};

const GenerativeAvatar: React.FC<{ username: string; size?: number }> = ({ username, size = 32 }) => {
  const hash = hashCode(username);
  const colors = ['#67e8f9', '#a5f3fc', '#f0f9ff', '#f43f5e', '#f9a8d4'];
  
  const background = colors[Math.abs(hash) % colors.length];
  const shapeColor1 = colors[Math.abs(hash * 3) % colors.length];
  const shapeColor2 = colors[Math.abs(hash * 5) % colors.length];

  const generatePath = (seed: number) => {
    let path = 'M ';
    for(let i = 0; i < 6; i++) {
        const x = (Math.abs(Math.sin(seed * (i+1)) * 100)) % 100;
        const y = (Math.abs(Math.cos(seed * (i+2)) * 100)) % 100;
        path += `${x.toFixed(0)} ${y.toFixed(0)} `;
    }
    return path + 'Z';
  }

  return (
    <div className="w-8 h-8 rounded-full flex-shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="rounded-full">
        <rect width="100" height="100" fill={background} />
        <path d={generatePath(hash)} fill={shapeColor1} opacity="0.5" />
        <path d={generatePath(hash * 2)} fill={shapeColor2} opacity="0.4" />
      </svg>
    </div>
  );
};

const Sticker: React.FC<{ stickerId: string }> = ({ stickerId }) => {
  const stickerSvg = STICKERS[stickerId];
  if (!stickerSvg) return null;

  return (
    <div 
      className="w-28 h-28 p-2"
      dangerouslySetInnerHTML={{ __html: stickerSvg }}
    />
  );
};


const CommunityVibe: React.FC<CommunityVibeProps> = ({ galleryItems, onBack }) => {
  const [selectedNft, setSelectedNft] = useState<NftData | null>(null);
  const [chatLog, setChatLog] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSelectNft = async (nft: NftData) => {
    setSelectedNft(nft);
    setIsLoading(true);
    setError(null);
    setChatLog([]);
    try {
      const log = await generateCommunityChat(nft.moodName, nft.prompt);
      setChatLog(log);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleBackToSelection = () => {
    setSelectedNft(null);
    setChatLog([]);
    setError(null);
  }

  if (!selectedNft) {
    return (
      <div className="w-full h-full flex flex-col animate-fade-in">
        <header className="p-4 border-b border-white/10 flex items-center space-x-3 flex-shrink-0">
            <button onClick={onBack} className="p-2 rounded-full hover:bg-white/10 transition-colors" aria-label="Back to Chat Hub">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
            </button>
            <div>
                <h2 className="text-xl font-bold font-display">Community Vibe</h2>
                <p className="text-sm text-gray-400">Select an NFT to see the conversation</p>
            </div>
        </header>
        <div className="flex-1 p-4 overflow-y-auto">
            {galleryItems.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                  {galleryItems.map(item => (
                    <button key={item.id} onClick={() => handleSelectNft(item)} className="aspect-square rounded-lg overflow-hidden relative group border-2 border-transparent hover:border-cyan-400 focus:border-cyan-400 transition-all">
                      <img src={item.imageUrl} alt={item.moodName} className="w-full h-full object-cover"/>
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <p className="text-white font-bold text-center">{item.moodName}</p>
                      </div>
                    </button>
                  ))}
                </div>
            ) : (
                <div className="text-center text-gray-400 flex flex-col items-center justify-center h-full">
                    <h3 className="text-xl font-bold">No Creations Yet</h3>
                    <p className="mt-2 max-w-sm">Create some art on the Home page, then come back here to see what the community is saying about your chosen moods.</p>
                </div>
            )}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col animate-fade-in">
        <header className="p-4 border-b border-white/10 flex items-center space-x-3 flex-shrink-0">
            <button onClick={handleBackToSelection} className="p-2 rounded-full hover:bg-white/10 transition-colors" aria-label="Back to NFT Selection">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
            </button>
            <img src={selectedNft.imageUrl} alt={selectedNft.moodName} className="w-10 h-10 rounded-md object-cover"/>
            <div>
                <h2 className="text-xl font-bold font-display">Vibe: {selectedNft.moodName}</h2>
                <p className="text-sm text-gray-400">Simulated community chat</p>
            </div>
        </header>

        <div className="flex-1 p-4 overflow-y-auto">
          {isLoading ? (
            <div className="flex justify-center items-center h-full flex-col">
              <div className="w-8 h-8 border-4 border-dashed rounded-full animate-spin border-cyan-400"></div>
              <p className="mt-4 text-gray-400">Tuning into the community frequency...</p>
            </div>
          ) : error ? (
            <div className="text-center text-red-300 flex flex-col items-center justify-center h-full">
              <h3 className="text-xl font-bold">Simulation Failed</h3>
              <p className="mt-2 max-w-sm">{error}</p>
              <button onClick={() => handleSelectNft(selectedNft)} className="mt-4 px-4 py-2 text-sm font-bold rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white">Try Again</button>
            </div>
          ) : (
            <div className="flex flex-col space-y-4">
              {chatLog.map((msg, index) => {
                const userColor = `hsl(${hashCode(msg.username) % 360}, 70%, 80%)`;
                return (
                  <div 
                    key={index} 
                    className="flex items-start gap-3 justify-start animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'backwards' }}
                  >
                    <GenerativeAvatar username={msg.username} />
                    <div className="flex flex-col">
                        <p className="font-bold text-sm" style={{color: userColor}}>{msg.username}</p>
                        {msg.text ? (
                            <div className="mt-1 max-w-xs md:max-w-md lg:max-w-lg rounded-xl rounded-tl-none px-4 py-2.5 bg-slate-800/70 border border-slate-700/50">
                                <p className="text-gray-200 whitespace-pre-wrap">{msg.text}</p>
                            </div>
                        ) : msg.stickerId ? (
                           <Sticker stickerId={msg.stickerId} />
                        ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
    </div>
  )
};

export default CommunityVibe;
