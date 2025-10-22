
import React from 'react';
import { Page } from '../types';

interface HeaderProps {
  onNavigate: (page: Page) => void;
  isLoggedIn: boolean;
  onConnectWallet: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, isLoggedIn, onConnectWallet }) => {
  const ProfileIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-300" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zM7 12a3 3 0 00-3 3v1h12v-1a3 3 0 00-3-3H7z" clipRule="evenodd" />
    </svg>
  );
  
  return (
    <header className="w-full max-w-screen-2xl mx-auto flex justify-between items-center py-4 px-4 sm:px-6">
      {/* Logo */}
      <div 
        className="text-left cursor-pointer flex-shrink-0"
        onClick={() => onNavigate('HOME')}
        role="button"
        aria-label="Go to Home page"
      >
        <h1 className="text-xl sm:text-2xl font-bold tracking-widest text-cyan-400 whitespace-nowrap font-display">
          MOODNFT
        </h1>
      </div>
      
      {/* Wallet/Profile */}
      <div className="flex items-center flex-shrink-0">
        {isLoggedIn ? (
          <button 
            onClick={() => onNavigate('PROFILE')}
            className="p-2 rounded-full hover:bg-white/10 transition-colors duration-200 flex-shrink-0"
            aria-label="View Profile"
          >
            <ProfileIcon />
          </button>
        ) : (
          <button 
            onClick={onConnectWallet}
            className="px-4 py-2 text-sm font-bold bg-cyan-600 hover:bg-cyan-500 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/20 whitespace-nowrap flex-shrink-0 font-display tracking-wider"
          >
            CONNECT
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;