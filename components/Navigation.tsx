
import React from 'react';
import { Page } from '../types';

interface NavigationProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const navItems: { id: Page; name: string }[] = [
  { id: 'HOME', name: 'Home' },
  { id: 'CHAT', name: 'Chat' },
  { id: 'GALLERY', name: 'Gallery' },
  { id: 'MARKETPLACE', name: 'Marketplace' },
];

const Navigation: React.FC<NavigationProps> = ({ currentPage, onNavigate }) => {
  return (
    <nav className="w-full flex justify-center items-center gap-x-2 sm:gap-x-6 md:gap-x-10 py-2 border-b border-t border-cyan-800/60">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          className={`px-3 sm:px-4 py-1.5 text-sm font-medium transition-all duration-300 border-b-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-t-sm whitespace-nowrap ${
            currentPage === item.id
              ? 'border-cyan-400 text-white'
              : 'border-transparent text-gray-400 hover:text-white hover:border-cyan-400/50'
          }`}
        >
          {item.name}
        </button>
      ))}
    </nav>
  );
};

export default Navigation;
