
import React, { useState } from 'react';
import { NftData } from '../types';
import NftGrid from '../components/NftGrid';

const GalleryPage: React.FC<{ items: NftData[] }> = ({ items }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  if (items.length === 0) {
    return (
      <div className="text-center text-gray-400 flex flex-col items-center justify-center h-full animate-fade-in">
        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-24 w-24 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <h2 className="mt-6 text-2xl font-bold">Your Gallery is Empty</h2>
        <p className="mt-2 max-w-md mx-auto">Go to the 'Home' page to generate your first Mood NFT. Your creations will appear here.</p>
      </div>
    );
  }

  const totalPages = Math.ceil(items.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = items.slice(indexOfFirstItem, indexOfLastItem);

  const nextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));

  return (
    <div className="w-full animate-fade-in">
      <h2 className="text-2xl font-bold text-center mb-8">My Creations</h2>
      <NftGrid items={currentItems} />

      {totalPages > 1 && (
        <div className="flex justify-center items-center mt-8 space-x-4">
          <button
            onClick={prevPage}
            disabled={currentPage === 1}
            className="px-3 py-1.5 text-sm font-semibold rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed bg-gray-800 border border-cyan-600 hover:bg-cyan-900/50 disabled:hover:bg-gray-800 text-cyan-300"
            aria-label="Go to previous page"
          >
            Previous
          </button>
          <span className="text-gray-400" aria-label={`Page ${currentPage} of ${totalPages}`}>
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={nextPage}
            disabled={currentPage === totalPages}
            className="px-3 py-1.5 text-sm font-semibold rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed bg-gray-800 border border-cyan-600 hover:bg-cyan-900/50 disabled:hover:bg-gray-800 text-cyan-300"
            aria-label="Go to next page"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;
