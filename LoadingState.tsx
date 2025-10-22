import React, { useState, useEffect } from 'react';

const LoadingState: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("Warming up the AI...");

  useEffect(() => {
    const timeouts: ReturnType<typeof setTimeout>[] = [];
    const steps = [
      { p: 15, d: 200, t: "Analyzing your mood..." },
      { p: 40, d: 1500, t: "Mixing the perfect colors..." },
      { p: 70, d: 2000, t: "Painting with algorithms..." },
      { p: 90, d: 3000, t: "Minting NFT on the MOOD chain..." },
      { p: 95, d: 1000, t: "Adding final touches..." },
    ];
    
    let delay = 100;
    steps.forEach(step => {
      const timeout = setTimeout(() => {
        setProgress(step.p);
        setStatusText(step.t);
      }, delay);
      timeouts.push(timeout);
      delay += step.d;
    });

    return () => {
      timeouts.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="text-center flex flex-col items-center justify-center h-full w-full max-w-md mx-auto animate-fade-in">
      <div className="w-12 h-12 border-4 border-dashed rounded-full animate-spin border-cyan-400"></div>
      <h3 className="text-xl font-bold mt-6 text-cyan-400 font-display tracking-wider">
        MINTING YOUR MOOD
      </h3>
      
      <div className="w-full bg-slate-800 rounded-full h-2.5 mt-8 overflow-hidden border border-slate-700" title={`Generation progress: ${progress}%`}>
        <div 
          className="bg-cyan-500 h-full rounded-full transition-all duration-1000 ease-out" 
          style={{ width: `${progress}%` }}
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Generation progress"
        ></div>
      </div>

      <p className="mt-4 text-gray-400 min-h-[2em] font-mono text-sm">
        {statusText}
      </p>
    </div>
  );
};

export default LoadingState;