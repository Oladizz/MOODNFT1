
import React from 'react';
import { NftData } from '../types';
import { MOODS, ICONS } from '../constants';

interface NftGridProps {
  items: NftData[];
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

const NftGrid: React.FC<NftGridProps> = ({ items }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {items.map((item) => {
        let mood = MOODS.find(m => m.id === item.moodId);
        if (!mood && item.moodId === 'CUSTOM') {
          mood = { id: 'CUSTOM', name: item.moodName, prompt: '', iconId: 'CUSTOM_TEXT' };
        }
        return (
          <div key={item.id} className="group relative bg-slate-800/50 rounded-xl overflow-hidden shadow-lg border border-cyan-500/30 transition-all duration-300 hover:shadow-cyan-500/20 hover:scale-105 hover:border-cyan-400">
            <img
              src={item.imageUrl}
              alt={`NFT for mood: ${item.moodName}`}
              className="w-full h-auto object-cover aspect-square transition-transform duration-300"
            />
             <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
               <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {mood && <MoodIcon iconId={mood.iconId} className="w-5 h-5 flex-shrink-0 text-cyan-300" />}
                  <span className="font-bold text-white text-sm truncate">{item.moodName}</span>
                </div>
                <span className="text-xs font-mono text-cyan-400 bg-cyan-900/50 px-2 py-0.5 rounded">#{item.tokenId.substring(0,4)}</span>
               </div>
            </div>

            <div className="absolute inset-0 bg-black/80 p-4 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="flex items-center gap-2 font-bold text-lg text-cyan-300">
                {mood && <MoodIcon iconId={mood.iconId} className="w-6 h-6 flex-shrink-0" />}
                <span className="truncate">{item.moodName}</span>
              </div>
              <p className="text-xs text-gray-300 mt-2 italic line-clamp-4">
                "{item.prompt}"
              </p>
            </div>
          </div>
        )
      })}
    </div>
  );
};

export default NftGrid;