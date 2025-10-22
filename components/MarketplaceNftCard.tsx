import React from 'react';
import { MarketplaceNftData } from '../types';
import { MOODS, ICONS } from '../constants';

interface MarketplaceNftCardProps {
  item: MarketplaceNftData;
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

const MarketplaceNftCard: React.FC<MarketplaceNftCardProps> = ({ item }) => {
  let mood = MOODS.find(m => m.id === item.moodId);
  if (!mood && item.moodId === 'CUSTOM') {
    mood = { id: 'CUSTOM', name: item.moodName, prompt: '', iconId: 'CUSTOM_TEXT' };
  }
  
  const truncateAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  }

  return (
    <div className="group relative bg-slate-800/50 rounded-xl overflow-hidden shadow-lg border border-cyan-500/30 transition-all duration-300 hover:shadow-cyan-500/20 hover:scale-105 hover:border-cyan-400">
      <img
        src={item.imageUrl}
        alt={`NFT for mood: ${item.moodName}`}
        className="w-full h-auto object-cover aspect-square transition-transform duration-300"
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-300 opacity-100 group-hover:opacity-0" />
      
      <div className="p-3 absolute bottom-0 left-0 right-0 space-y-2">
        <div className="flex items-center gap-2">
            {mood && <MoodIcon iconId={mood.iconId} className="w-5 h-5 flex-shrink-0 text-cyan-300" />}
            <span className="font-bold text-white text-sm truncate">{item.moodName}</span>
        </div>
        <div>
            <p className="text-xs text-cyan-400">Price</p>
            <p className="text-lg font-bold font-mono text-white">{item.price.toFixed(2)} ETH</p>
        </div>
      </div>

      <div className="absolute inset-0 bg-black/80 p-4 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="flex items-center gap-2 font-bold text-lg text-cyan-300">
          {mood && <MoodIcon iconId={mood.iconId} className="w-6 h-6 flex-shrink-0" />}
          <span className="truncate">{item.moodName}</span>
        </div>
        <p className="text-xs text-gray-400 mt-1">
            Seller: <span className="font-mono">{truncateAddress(item.sellerAddress)}</span>
        </p>
        <p className="text-sm text-gray-300 mt-2 italic line-clamp-3">
          "{item.prompt}"
        </p>
        <button className="w-full mt-4 text-sm font-bold py-2 px-4 rounded-lg bg-cyan-600 hover:bg-cyan-500 transition-colors font-display tracking-wider">
            BUY NOW
        </button>
      </div>
    </div>
  );
};

export default MarketplaceNftCard;