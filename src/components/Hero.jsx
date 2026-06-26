import React from 'react';

export const Hero = () => (
  <main className="px-8 md:px-16 pt-32 pb-24 max-w-7xl mx-auto flex flex-col items-center text-center">
    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm shadow-xl">
      <span className="flex h-2 w-2 relative">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-forsythia opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-forsythia"></span>
      </span>
      <span className="text-xs font-mono text-mystic-mint uppercase tracking-wider">Engine v2.0 is Live</span>
    </div>
    
    <h1 className="text-5xl md:text-7xl lg:text-8xl font-mono font-extrabold mb-8 leading-[1.1] tracking-tighter">
      Automate Chaos. <br />
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-forsythia via-deep-saffron to-mystic-mint">
        Synthesize Order.
      </span>
    </h1>
    
    <p className="text-lg md:text-xl text-mystic-mint max-w-2xl mb-12 leading-relaxed">
      The premium AI-driven data platform that automatically architects, deploys, and scales your pipelines in milliseconds. No more boilerplate.
    </p>

    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
      <button className="px-8 py-4 bg-forsythia text-oceanic-noir font-bold rounded-xl text-lg hover:bg-deep-saffron hover-micro-transition shadow-[0_0_30px_rgba(255,153,50,0.3)] transform hover:scale-105 flex justify-center items-center gap-2">
        Deploy Instance
        <img src="/svg/chevron-right.svg" alt="Right" className="w-5 h-5 filter invert" style={{ filter: 'brightness(0) saturate(100%) invert(14%) sepia(21%) saturate(1518%) hue-rotate(159deg) brightness(97%) contrast(92%)'}} />
      </button>
      <button className="px-8 py-4 bg-white/5 text-arctic-powder font-bold rounded-xl border border-white/10 text-lg hover:bg-white/10 hover-micro-transition flex justify-center items-center gap-2">
        <img src="/svg/search.svg" alt="Search" className="w-5 h-5 opacity-70" style={{ filter: 'brightness(0) saturate(100%) invert(100%) sepia(100%) saturate(0%) hue-rotate(288deg) brightness(102%) contrast(102%)' }} />
        Read Documentation
      </button>
    </div>
  </main>
);
