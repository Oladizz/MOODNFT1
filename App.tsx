
import React from 'react';
import { useState, useEffect } from 'react';
import { Page, NftData } from './types';
import Header from './components/Header';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import ChatPage from './pages/ChatPage';
import GalleryPage from './pages/GalleryPage';
import MarketplacePage from './pages/MarketplacePage';
import ProfilePage from './pages/ProfilePage';
import FusionPage from './pages/FusionPage';
import ConnectWalletModal from './components/ConnectWalletModal';

const MOCK_GALLERY_ITEMS: NftData[] = [
  {
    id: 'g1',
    imageUrl: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=800&auto=format&fit=crop',
    prompt: 'A breathtaking view of a spiraling nebula and distant galaxies, filled with deep blues, purples, and the brilliant light of a billion stars, inspiring a profound sense of infinite possibility.',
    moodId: 'COSMIC_AWE',
    moodName: 'Cosmic Awe',
    tokenId: 'C5A3E1B9',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    creatorAddress: '0x123abcde123abcde123abcde123abcde123abcde',
  },
  {
    id: 'g2',
    imageUrl: 'https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?q=80&w=800&auto=format&fit=crop',
    prompt: 'A chaotic and fiery masterpiece, with sharp angles, bold strokes, and intense, clashing colors representing rage and fury.',
    moodId: 'ANGRY',
    moodName: 'Angry',
    tokenId: 'FURY88A1',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    creatorAddress: '0x123abcde123abcde123abcde123abcde123abcde',
  },
  {
    id: 'g3',
    imageUrl: 'https://images.unsplash.com/photo-1617140237060-d09a58ba8edd?q=80&w=800&auto=format&fit=crop',
    prompt: 'A serene and tranquil landscape of peace, with smooth textures, gentle gradients, and a harmonious composition that soothes the soul.',
    moodId: 'CALM',
    moodName: 'Calm',
    tokenId: 'PEACE9B4',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    creatorAddress: '0x123abcde123abcde123abcde123abcde123abcde',
  },
  {
    id: 'g4',
    imageUrl: 'https://images.unsplash.com/photo-1542838223-3da395b253b8?q=80&w=800&auto=format&fit=crop',
    prompt: 'A joyful, vibrant explosion of light and color, radiating pure happiness and energy.',
    moodId: 'HAPPY',
    moodName: 'Happy',
    tokenId: 'JOYF7C22',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    creatorAddress: '0x123abcde123abcde123abcde123abcde123abcde',
  },
  {
    id: 'g5',
    imageUrl: 'https://images.unsplash.com/photo-1534027229342-9b5b25206357?q=80&w=800&auto=format&fit=crop',
    prompt: 'A deep, enigmatic scene shrouded in fog and shadows, with hidden details and an alluring sense of the unknown and magical.',
    moodId: 'MYSTERIOUS',
    moodName: 'Mysterious',
    tokenId: 'SHDW1A0F',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    creatorAddress: '0x123abcde123abcde123abcde123abcde123abcde',
  },
];

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('HOME');
  const [showConnectWalletModal, setShowConnectWalletModal] = useState(false);
  
  const [galleryItems, setGalleryItems] = useState<NftData[]>(() => {
    try {
      const savedItems = localStorage.getItem('moodnft-gallery');
      return savedItems ? JSON.parse(savedItems) : MOCK_GALLERY_ITEMS;
    } catch (error) {
      console.error("Failed to parse gallery items from localStorage", error);
      return MOCK_GALLERY_ITEMS;
    }
  });

  const [walletAddress, setWalletAddress] = useState<string | null>(() => {
    return localStorage.getItem('moodnft-walletAddress');
  });

  const [lastMintTimestamp, setLastMintTimestamp] = useState<number | null>(() => {
    const savedTimestamp = localStorage.getItem('moodnft-lastMint');
    return savedTimestamp ? parseInt(savedTimestamp, 10) : null;
  });
  
  const isLoggedIn = !!walletAddress;

  useEffect(() => {
    // Do not save mock data to local storage unless the user interacts
    const isMockData = galleryItems.length > 0 && galleryItems[0].id.startsWith('g');
    const savedItems = localStorage.getItem('moodnft-gallery');
    if (!isMockData || (savedItems && JSON.parse(savedItems).length !== 0)) {
       localStorage.setItem('moodnft-gallery', JSON.stringify(galleryItems));
    }
  }, [galleryItems]);

  useEffect(() => {
    if (walletAddress) {
      localStorage.setItem('moodnft-walletAddress', walletAddress);
    } else {
      localStorage.removeItem('moodnft-walletAddress');
    }
  }, [walletAddress]);
  
  useEffect(() => {
    if (lastMintTimestamp) {
      localStorage.setItem('moodnft-lastMint', lastMintTimestamp.toString());
    } else {
      localStorage.removeItem('moodnft-lastMint');
    }
  }, [lastMintTimestamp]);

  const handleConnectWallet = () => {
    const newAddress = "0x" + [...Array(40)].map(() => Math.floor(Math.random() * 16).toString(16)).join('');
    setWalletAddress(newAddress);
    setShowConnectWalletModal(false);
  };

  const handleLogout = () => {
    setWalletAddress(null);
    setCurrentPage('HOME');
  };

  const updateOrAddNftToGallery = (nft: NftData) => {
    setGalleryItems(prevItems => {
      const existingIndex = prevItems.findIndex(item => item.id === nft.id);
      if (existingIndex > -1) {
        const newItems = [...prevItems];
        newItems[existingIndex] = nft;
        return newItems;
      } else {
        // Clear mock data on first real addition
        const isPrevMockData = prevItems.length > 0 && prevItems[0].id.startsWith('g');
        return [nft, ...(isPrevMockData ? [] : prevItems)];
      }
    });
    setLastMintTimestamp(Date.now());
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'HOME':
        return <HomePage 
                  onNftGenerated={updateOrAddNftToGallery}
                  isLoggedIn={isLoggedIn}
                  onConnectWallet={() => setShowConnectWalletModal(true)}
                  walletAddress={walletAddress}
                  lastMintTimestamp={lastMintTimestamp}
                />;
      case 'CHAT':
        return <ChatPage galleryItems={galleryItems} />;
      case 'GALLERY':
        return <GalleryPage items={galleryItems} />;
      case 'MARKETPLACE':
        return <MarketplacePage />;
      case 'PROFILE':
        return <ProfilePage galleryItems={galleryItems} onLogout={handleLogout} onNavigate={setCurrentPage} walletAddress={walletAddress} />;
      case 'FUSION':
        return <FusionPage galleryItems={galleryItems} onNavigate={setCurrentPage} onNftGenerated={updateOrAddNftToGallery} creatorAddress={walletAddress} />;
      default:
        return <HomePage 
                  onNftGenerated={updateOrAddNftToGallery}
                  isLoggedIn={isLoggedIn}
                  onConnectWallet={() => setShowConnectWalletModal(true)}
                  walletAddress={walletAddress}
                  lastMintTimestamp={lastMintTimestamp}
                />;
    }
  };

  return (
    <div className="min-h-screen text-white flex flex-col">
      <Header 
        onNavigate={setCurrentPage}
        isLoggedIn={isLoggedIn}
        onConnectWallet={() => setShowConnectWalletModal(true)} 
      />
      <Navigation
        currentPage={currentPage} 
        onNavigate={setCurrentPage}
      />
      <main className="w-full flex-grow flex justify-center p-4 sm:p-6">
        <div className="w-full h-full max-w-screen-2xl bg-slate-900/50 rounded-2xl border border-cyan-800/60 shadow-2xl p-4 sm:p-6 md:p-8 flex flex-col">
          {renderPage()}
        </div>
      </main>
      <footer className="w-full text-center py-4 px-6 text-gray-500 text-sm border-t border-cyan-800/60">
        <p>MOODNFT © 2024. Your emotions, immortalized as art.</p>
      </footer>
      {showConnectWalletModal && (
        <ConnectWalletModal 
          onClose={() => setShowConnectWalletModal(false)}
          onConnected={handleConnectWallet}
        />
      )}
    </div>
  );
};

export default App;
