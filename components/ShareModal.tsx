import React, { useState, useEffect } from 'react';
import { NftData } from '../types';

interface ShareModalProps {
  nftData: NftData;
  onClose: () => void;
}

const ShareModal: React.FC<ShareModalProps> = ({ nftData, onClose }) => {
  const [copyButtonText, setCopyButtonText] = useState('Copy Link');

  const handleCopyLink = () => {
    navigator.clipboard.writeText(nftData.imageUrl).then(() => {
      setCopyButtonText('Copied!');
      setTimeout(() => setCopyButtonText('Copy Link'), 2000);
    }).catch(err => {
      console.error('Failed to copy link: ', err);
      setCopyButtonText('Failed!');
      setTimeout(() => setCopyButtonText('Copy Link'), 2000);
    });
  };

  const shareText = `Check out my AI-generated MoodNFT! Prompt: "${nftData.prompt}" #MoodNFT #AIArt`;
  const twitterShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;

  // Close modal on escape key press
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const socialButtons = [
    { name: 'Twitter', url: twitterShareUrl, icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
        </svg>
    )},
  ];

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[60] animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
    >
      <div
        className="bg-gray-900/80 rounded-2xl border border-cyan-700/50 shadow-2xl w-full max-w-md m-4 p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        <h2 id="share-modal-title" className="text-xl font-bold text-center mb-4">Share your MoodNFT</h2>

        <img
          src={nftData.imageUrl}
          alt="Generated Mood NFT"
          className="w-full h-auto object-cover aspect-square rounded-lg border border-cyan-800/60"
        />

        <div className="mt-6">
          <label htmlFor="share-link" className="text-sm font-semibold text-gray-300">
            Direct Image Link
          </label>
          <div className="flex items-center gap-2 mt-1">
            <input
              id="share-link"
              type="text"
              readOnly
              value="Your image's direct link (data URL)."
              className="w-full p-2 bg-gray-950 border border-gray-600 rounded-lg text-gray-400 text-sm truncate"
            />
            <button
              onClick={handleCopyLink}
              className="w-28 text-sm flex-shrink-0 font-bold py-2 px-4 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-all duration-300"
            >
              {copyButtonText}
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-1">Note: This is a data URL. Paste it in your browser to view, but it may not work in all apps.</p>
        </div>

        <div className="mt-6">
            <p className="text-sm font-semibold text-gray-300 mb-2 text-center">Share on social media</p>
            <div className="flex justify-center gap-4">
                {socialButtons.map(social => (
                     <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full font-bold py-2.5 px-6 rounded-lg bg-gray-700 hover:bg-gray-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
                        aria-label={`Share on ${social.name}`}
                    >
                        {social.icon}
                        <span>{social.name}</span>
                    </a>
                ))}
            </div>
             <p className="text-xs text-gray-500 mt-2 text-center">Tip: Download the image first to attach it to your post!</p>
        </div>
      </div>
    </div>
  );
};

export default ShareModal;
