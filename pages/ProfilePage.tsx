
import React, { useState, useEffect, useMemo } from 'react';
import { NftData, Page } from '../types';
import { MOODS, ICONS, FUSION_UNLOCK_COUNT } from '../constants';
import NftGrid from '../components/NftGrid';

interface ProfilePageProps {
  galleryItems: NftData[];
  onLogout: () => void;
  onNavigate: (page: Page) => void;
  walletAddress: string | null;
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

const StatCard: React.FC<{ icon: React.ReactNode; value: number | string; label: string }> = ({ icon, value, label }) => (
  <div className="glass-effect p-4 rounded-xl flex items-center space-x-4 flex-grow">
    <div className="text-3xl flex-shrink-0 w-12 h-12 flex items-center justify-center">{icon}</div>
    <div>
      <p className="text-2xl font-bold font-mono text-white">{value}</p>
      <p className="text-sm text-gray-400">{label}</p>
    </div>
  </div>
);


const calculateStats = (items: NftData[]) => {
  const totalMints = items.length;
  if (totalMints === 0) {
    return { totalMints: 0, currentStreak: 0, longestStreak: 0 };
  }

  const mintDates = items.map(item => new Date(item.createdAt));
  
  const uniqueDays = new Set<number>();
  mintDates.forEach(date => {
    const startOfDay = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
    uniqueDays.add(startOfDay.getTime());
  });

  const sortedDays = Array.from(uniqueDays).sort((a, b) => a - b);

  if (sortedDays.length === 0) {
    return { totalMints, currentStreak: 0, longestStreak: 0 };
  }

  let longestStreak = 0;
  let currentRun = 1;
  for (let i = 1; i < sortedDays.length; i++) {
    const dayInMillis = 24 * 60 * 60 * 1000;
    if (sortedDays[i] - sortedDays[i - 1] === dayInMillis) {
      currentRun++;
    } else {
      longestStreak = Math.max(longestStreak, currentRun);
      currentRun = 1;
    }
  }
  longestStreak = Math.max(longestStreak, currentRun);

  let userCurrentStreak = 0;
  const now = new Date();
  const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())).getTime();
  const yesterday = today - (24 * 60 * 60 * 1000);
  
  const lastMintDay = sortedDays[sortedDays.length - 1];

  if (lastMintDay === today || lastMintDay === yesterday) {
    userCurrentStreak = 1;
    let lastCheckedDay = lastMintDay;
    for (let i = sortedDays.length - 2; i >= 0; i--) {
      const dayInMillis = 24 * 60 * 60 * 1000;
      if (lastCheckedDay - sortedDays[i] === dayInMillis) {
        userCurrentStreak++;
        lastCheckedDay = sortedDays[i];
      } else {
        break;
      }
    }
  }

  return { totalMints, currentStreak: userCurrentStreak, longestStreak };
};

const ProfilePage: React.FC<ProfilePageProps> = ({ galleryItems, onLogout, onNavigate, walletAddress }) => {
  const [favoriteMoods, setFavoriteMoods] = useState<string[]>([]);
  const FAVORITES_STORAGE_KEY = 'moodnft-favorite-moods';
  
  const stats = useMemo(() => calculateStats(galleryItems), [galleryItems]);
  const canFuse = galleryItems.length >= FUSION_UNLOCK_COUNT;

  const { monthName, days, mintsMap } = useMemo(() => {
    const now = new Date();
    const month = now.getMonth();
    const year = now.getFullYear();
    const monthName = now.toLocaleString('default', { month: 'long' });

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfWeek = new Date(year, month, 1).getDay(); // 0=Sun, 6=Sat

    const mintsMap = new Map<number, NftData>();
    galleryItems.forEach(item => {
      const d = new Date(item.createdAt);
      if (d.getFullYear() === year && d.getMonth() === month) {
        mintsMap.set(d.getDate(), item);
      }
    });

    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    
    // Add blank days to align the start of the month
    for (let i = 0; i < firstDayOfWeek; i++) {
      days.unshift(0); 
    }
    
    return { monthName, days, mintsMap };
  }, [galleryItems]);

  useEffect(() => {
    try {
      const storedFavorites = localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (storedFavorites) {
        setFavoriteMoods(JSON.parse(storedFavorites));
      }
    } catch (error) {
      console.error("Failed to parse favorite moods from localStorage", error);
    }
  }, []);

  const toggleFavorite = (moodId: string) => {
    const updatedFavorites = favoriteMoods.includes(moodId)
      ? favoriteMoods.filter(id => id !== moodId)
      : [...favoriteMoods, moodId];
    
    setFavoriteMoods(updatedFavorites);
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(updatedFavorites));
  };
  
  if (!walletAddress) {
    return (
       <div className="text-center text-gray-400 flex flex-col items-center justify-center h-full animate-fade-in">
        <h2 className="mt-6 text-2xl font-bold font-display">Profile Not Found</h2>
        <p className="mt-2 max-w-md mx-auto">Please connect your wallet to view your profile.</p>
      </div>
    )
  }

  return (
    <div className="w-full animate-fade-in space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display tracking-wider">My Profile</h1>
          <p className="text-gray-400 mt-1">
            Address: <span className="font-mono bg-white/10 px-2 py-1 rounded text-sm">{walletAddress}</span>
          </p>
        </div>
        <button
          onClick={onLogout}
          className="w-full sm:w-auto text-sm font-bold py-2 px-4 rounded-lg bg-transparent text-cyan-300 border border-cyan-600 hover:bg-cyan-900/50 transition-all duration-300 transform hover:scale-105 font-display tracking-wider"
        >
          DISCONNECT
        </button>
      </div>

       <div>
        <h2 className="text-xl font-bold mb-4 font-display">My Stats</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <StatCard 
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>} 
            value={stats.totalMints} 
            label="Total Mints" 
          />
          <StatCard 
            icon={<div className={stats.currentStreak > 0 ? 'animate-pulse' : ''}><svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-orange-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.675-.8-1.238-1.522-1.238-.921 0-1.522.836-1.522 1.522 0 .521.283.921.624 1.258.12.112.232.227.33.342.112.124.212.257.3.398.12.192.19.41.19.642 0 .23-.07.45-.19.642-.088.141-.188.274-.3.398a2.624 2.624 0 01-.33.342c-.341.337-.624.737-.624 1.258 0 .686.601 1.522 1.522 1.522.722 0 1.177-.563 1.522-1.238a1 1 0 00.385-1.45c-.345-.675.3-1.538 1.158-1.538.921 0 1.522-.836 1.522-1.522s-.601-1.522-1.522-1.522c-.722 0-1.177.563-1.522 1.238a1 1 0 00-.385 1.45z" clipRule="evenodd" /></svg></div>}
            value={stats.currentStreak} 
            label="Current Streak" 
          />
          <StatCard 
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-yellow-400" viewBox="0 0 20 20" fill="currentColor"><path d="M11 3a1 1 0 10-2 0v1.158l-1.83-1.83a1 1 0 00-1.414 1.414l.002.002L7.172 6H3a1 1 0 000 2h2.172l-2.07 2.07a1 1 0 001.414 1.414l1.328-1.328A3 3 0 008 13.828V17a1 1 0 102 0v-3.172a3 3 0 00.121-1.92l1.363-1.362a1 1 0 001.414-1.414L12.828 8H15a1 1 0 100-2h-4.172l1.414-1.414.002-.002a1 1 0 00-1.414-1.414L11 4.158V3z" /><path d="M4 10a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1z" /></svg>}
            value={stats.longestStreak} 
            label="Longest Streak" 
          />
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold font-display mb-4">Monthly Mood Board</h2>
        <div className="w-full max-w-4xl glass-effect p-6 rounded-2xl mx-auto">
          <h3 className="text-xl font-bold text-center mb-6 font-display tracking-wider">{monthName}</h3>
          <div className="grid grid-cols-7 gap-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center font-bold text-xs text-cyan-400/70">{day}</div>
            ))}
            {days.map((day, index) => {
              if (day === 0) {
                return <div key={`blank-${index}`}></div>;
              }
              const mintedNft = mintsMap.get(day);
              const isToday = day === new Date().getDate();
              const isPast = day < new Date().getDate();

              if (mintedNft) {
                const mood = MOODS.find(m => m.id === mintedNft.moodId);
                return (
                  <div key={day} className="relative aspect-square bg-slate-800/50 rounded-lg flex items-center justify-center p-1 group">
                    <img src={mintedNft.imageUrl} alt={mintedNft.moodName} className="w-full h-full object-cover rounded-md"/>
                    <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center text-center p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {mood && <MoodIcon iconId={mood.iconId} className="w-6 h-6 text-cyan-300" />}
                      <p className="text-xs font-bold text-white mt-1">{mintedNft.moodName}</p>
                    </div>
                    <span className="absolute top-1 left-1 text-xs font-bold text-white bg-black/50 px-1 rounded">{day}</span>
                  </div>
                );
              }
              
              return (
                <div key={day} className={`relative aspect-square rounded-lg flex items-center justify-center ${isPast ? 'bg-slate-800/30' : 'bg-slate-900/30'}`}>
                  <span className={`text-xs font-bold ${isPast ? 'text-gray-600' : 'text-gray-500'}`}>{day}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="mt-8 w-full max-w-md mx-auto">
          <button
            onClick={() => onNavigate('FUSION')}
            disabled={!canFuse}
            className="w-full font-bold py-3 px-6 rounded-lg bg-purple-600 hover:bg-purple-500 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/20 disabled:bg-slate-700 disabled:text-gray-400 disabled:cursor-not-allowed disabled:scale-100 font-display tracking-wider flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v2a2 2 0 01-2 2H7a2 2 0 01-2-2V4zm2 0v2h6V4H7zm-2 8a2 2 0 012-2h6a2 2 0 012 2v2a2 2 0 01-2 2H7a2 2 0 01-2-2v-2zm2 0v2h6v-2H7z" /></svg>
            FUSE YOUR MOODS
          </button>
          <p className="text-center text-sm text-gray-400 mt-2">{galleryItems.length} / {FUSION_UNLOCK_COUNT} moods minted to unlock.</p>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-3 font-display">Favorite Moods</h2>
        <p className="text-gray-400 mb-5 text-sm max-w-2xl">
          Select your go-to moods. Your preferences are saved on this device for easy access.
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
          {MOODS.map((mood) => {
            const isFavorite = favoriteMoods.includes(mood.id);
            return (
              <button
                key={mood.id}
                onClick={() => toggleFavorite(mood.id)}
                className={`p-2 rounded-lg text-center transition-all duration-200 border-2 bg-slate-900 flex flex-col items-center justify-center aspect-square group ${
                  isFavorite
                    ? 'border-cyan-400 bg-cyan-900/20'
                    : 'border-slate-700 hover:bg-slate-800 hover:border-cyan-400/50'
                }`}
                aria-pressed={isFavorite}
                aria-label={`Toggle ${mood.name} as a favorite mood`}
              >
                <MoodIcon iconId={mood.iconId} className={`w-7 h-7 sm:w-8 sm:h-8 transition-colors ${isFavorite ? 'text-cyan-400' : 'text-gray-300 group-hover:text-cyan-400'}`} />
                <p className="mt-1.5 text-xs font-semibold">{mood.name}</p>
              </button>
            );
          })}
        </div>
      </div>
      
      <div>
        <h2 className="text-xl font-bold mb-5 font-display">My NFT Collection ({galleryItems.length})</h2>
        {galleryItems.length === 0 ? (
          <div className="text-center text-gray-400 py-16 bg-slate-900/50 rounded-2xl border border-dashed border-slate-700 flex flex-col items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-16 w-16 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <h3 className="mt-4 text-xl font-semibold text-white">Your collection is empty</h3>
            <p className="mt-2 max-w-xs">It looks like you haven't created any art yet. Let's change that!</p>
            <button 
              onClick={() => onNavigate('HOME')}
              className="mt-6 text-base font-bold py-2.5 px-6 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-all duration-300 transform hover:scale-105 shadow-lg font-display tracking-wider"
            >
              Create your first NFT
            </button>
          </div>
        ) : (
          <NftGrid items={galleryItems} />
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
