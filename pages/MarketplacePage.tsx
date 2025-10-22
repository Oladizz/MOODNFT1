import React from 'react';
import { MarketplaceNftData } from '../types';
import { MOODS } from '../constants';
import MarketplaceNftCard from '../components/MarketplaceNftCard';

const mockMarketplaceNfts: MarketplaceNftData[] = [
  {
    id: 'm1',
    imageUrl: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=800&auto=format&fit=crop',
    prompt: 'A breathtaking view of a spiraling nebula and distant galaxies, filled with deep blues, purples, and the brilliant light of a billion stars, inspiring a profound sense of infinite possibility.',
    moodId: 'COSMIC_AWE',
    moodName: 'Cosmic Awe',
    tokenId: 'C5A3E1B9',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    creatorAddress: '0x123...4567',
    price: 0.25,
    sellerAddress: '0xabc...def0',
  },
  {
    id: 'm2',
    imageUrl: 'https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?q=80&w=800&auto=format&fit=crop',
    prompt: 'A chaotic and fiery masterpiece, with sharp angles, bold strokes, and intense, clashing colors representing rage and fury.',
    moodId: 'ANGRY',
    moodName: 'Angry',
    tokenId: 'FURY88A1',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    creatorAddress: '0x456...7890',
    price: 0.42,
    sellerAddress: '0x456...7890',
  },
  {
    id: 'm3',
    imageUrl: 'https://images.unsplash.com/photo-1617140237060-d09a58ba8edd?q=80&w=800&auto=format&fit=crop',
    prompt: 'A serene and tranquil landscape of peace, with smooth textures, gentle gradients, and a harmonious composition that soothes the soul.',
    moodId: 'CALM',
    moodName: 'Calm',
    tokenId: 'PEACE9B4',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    creatorAddress: '0x789...0123',
    price: 0.18,
    sellerAddress: '0x789...0123',
  },
  {
    id: 'm4',
    imageUrl: 'https://images.unsplash.com/photo-1542838223-3da395b253b8?q=80&w=800&auto=format&fit=crop',
    prompt: 'A joyful, vibrant explosion of light and color, radiating pure happiness and energy.',
    moodId: 'HAPPY',
    moodName: 'Happy',
    tokenId: 'JOYF7C22',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    creatorAddress: '0xabc...def0',
    price: 0.33,
    sellerAddress: '0x789...0123',
  },
  {
    id: 'm5',
    imageUrl: 'https://images.unsplash.com/photo-1534027229342-9b5b25206357?q=80&w=800&auto=format&fit=crop',
    prompt: 'A deep, enigmatic scene shrouded in fog and shadows, with hidden details and an alluring sense of the unknown and magical.',
    moodId: 'MYSTERIOUS',
    moodName: 'Mysterious',
    tokenId: 'SHDW1A0F',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    creatorAddress: '0xdef...1234',
    price: 0.75,
    sellerAddress: '0xdef...1234',
  },
  {
    id: 'm6',
    imageUrl: 'https://images.unsplash.com/photo-1506792006437-256b698de92a?q=80&w=800&auto=format&fit=crop',
    prompt: 'A surreal, enchanting world brimming with playful absurdity and vibrant, candy-like colors, where floating islands and fantastical creatures inspire pure, childlike awe.',
    moodId: 'WHIMSICAL_WONDER',
    moodName: 'Whimsical Wonder',
    tokenId: 'WNDR7B4C',
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    creatorAddress: '0xghi...5678',
    price: 0.22,
    sellerAddress: '0xabc...def0',
  },
  {
    id: 'm7',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723a9ce6890?q=80&w=800&auto=format&fit=crop',
    prompt: 'Gentle waves lapping on a shore, with Oceanic Blues creating a feeling of calm and peace.',
    moodId: 'CALM',
    moodName: 'Calm',
    tokenId: 'OCEAN2C3',
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    creatorAddress: '0x123...0123',
    price: 0.15,
    sellerAddress: '0x123...0123',
  },
  {
    id: 'm8',
    imageUrl: 'https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=800&auto=format&fit=crop',
    prompt: 'A dark and passionate scene of dramatic shadows and deep crimson hues, where elegant, melancholic beauty is intertwined with a sense of tragic, eternal love.',
    moodId: 'GOTHIC_ROMANCE',
    moodName: 'Gothic Romance',
    tokenId: 'GOTH9D8A',
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    creatorAddress: '0x456...5678',
    price: 0.66,
    sellerAddress: '0xabc...def0',
  },
];

const FilterDropdown: React.FC<{ label: string, options: string[], icon: React.ReactNode }> = ({ label, options, icon }) => (
  <div className="relative">
    <select 
      className="appearance-none w-full bg-slate-800/60 border border-slate-700 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
      aria-label={`Filter by ${label}`}
    >
      <option>{label}</option>
      {options.map(opt => <option key={opt}>{opt}</option>)}
    </select>
    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
      {icon}
    </div>
  </div>
);

const MarketplacePage: React.FC = () => {
  return (
    <div className="w-full animate-fade-in flex flex-col h-full">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-200 font-display tracking-wider">
          Marketplace
        </h2>
        <p className="text-gray-400 max-w-xl mx-auto mt-2">
          Discover, collect, and trade unique MoodNFTs from the community.
        </p>
      </div>

      {/* Filters */}
      <div className="w-full glass-effect rounded-xl p-4 mb-6 flex-shrink-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="relative sm:col-span-2 lg:col-span-1">
            <input 
              type="text"
              placeholder="Search by mood, artist, or token ID..."
              className="w-full bg-slate-800/60 border border-slate-700 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
            />
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>
          </div>
          <FilterDropdown 
            label="Sort By" 
            options={['Recently Listed', 'Price: High to Low', 'Price: Low to High']}
            icon={<svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12"></path></svg>}
          />
          <FilterDropdown 
            label="Moods" 
            options={MOODS.map(m => m.name)}
            icon={<svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>}
          />
           <button className="w-full text-sm font-bold py-2 px-4 rounded-lg bg-cyan-600 hover:bg-cyan-500 transition-colors font-display tracking-wider">
              APPLY FILTERS
            </button>
        </div>
      </div>
      
      {/* NFT Scroll container */}
      <div className="flex-1 overflow-x-auto custom-scrollbar -mx-4 sm:-mx-6 md:-mx-8 px-4 sm:px-6 md:px-8 pb-4">
        <div className="flex space-x-4">
            {mockMarketplaceNfts.map(item => (
                <div key={item.id} className="w-56 flex-shrink-0">
                    <MarketplaceNftCard item={item} />
                </div>
            ))}
        </div>
      </div>
      
       <div className="text-center mt-4 text-sm text-gray-500 flex-shrink-0">
          <p>Marketplace functionality is coming soon. This is a design preview.</p>
        </div>
    </div>
  );
};

export default MarketplacePage;