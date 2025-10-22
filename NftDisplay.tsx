import React, { useCallback, useState } from 'react';
import { NftData } from './types';
import ShareModal from './components/ShareModal';
import { editImage } from './services/geminiService';

interface NftDisplayProps {
  nftData: NftData;
  onUpdate?: (updatedNft: NftData) => void;
}

const NftDisplay: React.FC<NftDisplayProps> = ({ nftData, onUpdate }) => {
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isRemixing, setIsRemixing] = useState(false);
  const [remixPrompt, setRemixPrompt] = useState('');
  const [remixError, setRemixError] = useState<string | null>(null);
  const [isRemixLoading, setIsRemixLoading] = useState(false);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);

  const handleDownload = useCallback(() => {
    if (!nftData.imageUrl) return;
    const link = document.createElement('a');
    link.href = nftData.imageUrl;
    link.download = `MOODNFT-${nftData.tokenId}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [nftData.imageUrl, nftData.tokenId]);

  const truncateAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  }

  const handleStartRemix = () => {
    setOriginalImageUrl(nftData.imageUrl); // Save the original image
    setIsRemixing(true);
    setRemixError(null);
  };

  const handleCancelRemix = () => {
    setIsRemixing(false);
    setRemixPrompt('');
    setRemixError(null);
    if (originalImageUrl && onUpdate) {
        onUpdate({ ...nftData, imageUrl: originalImageUrl }); // Revert to original
    }
  };

  const handleApplyRemix = async () => {
    if (!remixPrompt.trim() || !onUpdate) return;
    setIsRemixLoading(true);
    setRemixError(null);
    try {
      const newImageUrl = await editImage(nftData.imageUrl, remixPrompt);
      const updatedNft = { ...nftData, imageUrl: newImageUrl, prompt: `${nftData.prompt}\n\nRemix: "${remixPrompt}"` };
      onUpdate(updatedNft);
      setRemixPrompt('');
    } catch (err) {
      setRemixError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsRemixLoading(false);
    }
  };

  return (
    <>
      <div className="w-full max-w-md animate-fade-in">
        <div className="glass-effect rounded-xl overflow-hidden shadow-2xl shadow-cyan-500/10">
          <div className="relative">
            <img
              src={nftData.imageUrl}
              alt="Generated Mood NFT"
              className="w-full h-auto object-cover aspect-square"
            />
            {isRemixLoading && (
              <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center text-center p-4 backdrop-blur-sm">
                <div className="w-8 h-8 border-4 border-dashed rounded-full animate-spin border-cyan-400"></div>
                <p className="mt-4 text-gray-300 font-mono text-sm">Remixing your art...</p>
              </div>
            )}
          </div>
          <div className="p-4 space-y-4">
             {isRemixing ? (
              <div className="animate-fade-in">
                <label htmlFor="remix-prompt" className="font-bold text-lg text-white font-display tracking-wider mb-2 block">Remix Your Art</label>
                <textarea
                  id="remix-prompt"
                  value={remixPrompt}
                  onChange={(e) => setRemixPrompt(e.target.value)}
                  placeholder="e.g., 'Add a shooting star' or 'Make it night time'"
                  className="w-full p-2 bg-slate-800 border border-slate-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-200 resize-none text-sm"
                  rows={2}
                  aria-label="Describe your change"
                />
                {remixError && <p className="text-sm text-red-400 mt-2 text-center">{remixError}</p>}
              </div>
            ) : (
              <div>
                <p className="text-sm text-cyan-400 font-mono">{nftData.moodName}</p>
                <h3 className="font-bold text-2xl text-white font-display tracking-wider">
                  MOOD #{nftData.tokenId}
                </h3>
              
                <div className="text-xs font-mono text-gray-400 space-y-1 mt-4">
                  <p>
                    <span className="opacity-70">Minted On:</span> {new Date(nftData.createdAt).toLocaleDateString()}
                  </p>
                  <p>
                    <span className="opacity-70">Owned By:</span> {truncateAddress(nftData.creatorAddress)}
                  </p>
                </div>

                <details className="bg-black/20 p-3 rounded-md mt-4">
                  <summary className="text-sm font-semibold cursor-pointer text-gray-300">View Prompt</summary>
                  <p className="text-sm text-gray-300 mt-2 italic whitespace-pre-wrap">
                    "{nftData.prompt}"
                  </p>
                </details>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6">
           {isRemixing ? (
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={handleApplyRemix}
                disabled={!remixPrompt.trim() || isRemixLoading}
                className="w-full font-bold py-2.5 px-6 rounded-lg bg-cyan-600 hover:bg-cyan-500 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/20 disabled:bg-slate-700 disabled:text-gray-400 disabled:cursor-not-allowed disabled:scale-100 font-display flex items-center justify-center"
              >
                {isRemixLoading ? 'APPLYING...' : 'APPLY REMIX'}
              </button>
              <button 
                onClick={handleCancelRemix}
                disabled={isRemixLoading}
                className="w-full font-bold py-2.5 px-6 rounded-lg bg-transparent text-cyan-300 border border-cyan-600 hover:bg-cyan-900/50 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 font-display"
              >
                CANCEL
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {onUpdate && (
                <button
                  onClick={handleStartRemix}
                  className="w-full font-bold py-3 px-6 rounded-lg bg-cyan-600 hover:bg-cyan-500 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/20 font-display"
                >
                  REMIX THIS ART
                </button>
              )}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setIsShareModalOpen(true)}
                  className="w-full font-bold py-2.5 px-6 rounded-lg bg-slate-700/50 text-cyan-300 border border-cyan-800/60 hover:bg-slate-700 transition-all duration-300 font-display"
                >
                  SHARE
                </button>
                <button 
                  onClick={handleDownload}
                  className="w-full font-bold py-2.5 px-6 rounded-lg bg-slate-700/50 text-cyan-300 border border-cyan-800/60 hover:bg-slate-700 transition-all duration-300 font-display"
                >
                  DOWNLOAD
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      {isShareModalOpen && (
        <ShareModal 
          nftData={nftData}
          onClose={() => setIsShareModalOpen(false)}
        />
      )}
    </>
  );
};

export default NftDisplay;