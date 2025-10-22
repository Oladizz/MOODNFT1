import React, { useState } from 'react';
import { NftData } from '../types';
import AuraChat from '../components/AuraChat';
import CommunityVibe from '../components/CommunityVibe';

interface ChatPageProps {
  galleryItems: NftData[];
}

const ChatHub: React.FC<{ onSelect: (view: 'AURA' | 'COMMUNITY') => void }> = ({ onSelect }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center animate-fade-in p-4">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-200 font-display tracking-wider">
          Chat Hub
        </h2>
        <p className="text-gray-400 max-w-xl mx-auto mt-2">
          Connect with your creativity. Choose a personal chat with your AI companion, Aura, or tune into the community vibe.
        </p>
      </div>
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Aura Chat Card */}
        <button
          onClick={() => onSelect('AURA')}
          className="glass-effect p-8 rounded-2xl text-left flex flex-col items-start transition-all duration-300 hover:border-cyan-400 hover:scale-[1.02] hover:shadow-2xl hover:shadow-cyan-500/10 focus:border-cyan-400"
        >
          <div className="w-12 h-12 rounded-full bg-cyan-800 flex items-center justify-center flex-shrink-0 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-cyan-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-white font-display">Personal Chat with Aura</h3>
          <p className="text-gray-400 mt-1 flex-grow">
            Have a one-on-one conversation with your AI Art Companion to reflect on your creations and explore your feelings.
          </p>
          <span className="mt-6 text-sm font-bold text-cyan-400">Start Chatting &rarr;</span>
        </button>

        {/* Community Vibe Card */}
        <button
          onClick={() => onSelect('COMMUNITY')}
          className="glass-effect p-8 rounded-2xl text-left flex flex-col items-start transition-all duration-300 hover:border-cyan-400 hover:scale-[1.02] hover:shadow-2xl hover:shadow-cyan-500/10 focus:border-cyan-400"
        >
          <div className="w-12 h-12 rounded-full bg-purple-800 flex items-center justify-center flex-shrink-0 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-purple-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-white font-display">Community Vibe</h3>
          <p className="text-gray-400 mt-1 flex-grow">
            Select one of your NFTs and see an AI-simulated chat from other artists discussing the same mood.
          </p>
          <span className="mt-6 text-sm font-bold text-purple-400">Explore Vibe &rarr;</span>
        </button>
      </div>
    </div>
  );
};


const ChatPage: React.FC<ChatPageProps> = ({ galleryItems }) => {
  const [view, setView] = useState<'HUB' | 'AURA' | 'COMMUNITY'>('HUB');

  switch (view) {
    case 'AURA':
      return <AuraChat galleryItems={galleryItems} onBack={() => setView('HUB')} />;
    case 'COMMUNITY':
      return <CommunityVibe galleryItems={galleryItems} onBack={() => setView('HUB')} />;
    case 'HUB':
    default:
      return <ChatHub onSelect={setView} />;
  }
};

export default ChatPage;