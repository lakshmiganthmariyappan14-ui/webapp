import React from 'react';

export const LongTerm = () => {
  return (
    <section className="bg-arctic-powder text-oceanic-noir">
      <div className="flex flex-col md:flex-row">
        
        {/* Left Visual Pane (Sticky) */}
        <div className="w-full md:w-1/2 h-[50vh] md:h-screen sticky top-0 bg-oceanic-noir overflow-hidden flex items-center justify-center border-r border-mystic-mint/10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-nocturnal-expedition/40 to-oceanic-noir z-0"></div>
          {/* Giant CSS Eye Mockup */}
          <div className="relative z-10 w-[150%] md:w-full h-full flex items-center justify-center opacity-40 blur-[1px]">
            <svg viewBox="0 0 100 50" className="w-full h-auto drop-shadow-2xl">
              <path d="M10,25 C30,0 70,0 90,25 C70,50 30,50 10,25 Z" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" strokeDasharray="1 2"/>
              <circle cx="50" cy="25" r="10" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="0.5"/>
              <circle cx="50" cy="25" r="3" fill="rgba(255,255,255,0.8)" />
            </svg>
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSJ0cmFuc3BhcmVudCIvPgo8Y2lyY2xlIGN4PSIxIiBjeT0iMSIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIi8+Cjwvc3ZnPg==')] opacity-50 mix-blend-overlay"></div>
          </div>
        </div>

        {/* Right Content Pane (Scrolls) */}
        <div className="w-full md:w-1/2 p-12 md:p-24 lg:p-32">
          <h2 className="text-5xl md:text-7xl tracking-tighter leading-[0.9] mb-12">Built for the long term</h2>
          <p className="text-xl text-oceanic-noir/70 mb-24 max-w-md">We don't just ship code; we architect neural ecosystems. Our approach combines rigorous testing with rapid deployment cycles.</p>

          <div className="space-y-24">
            <div>
              <div className="w-16 h-16 bg-white border border-oceanic-noir/10 rounded-2xl shadow-sm mb-6 flex items-center justify-center">
                 <img src="/svg/cube-16-solid.svg" className="w-8 h-8 filter invert" style={{ filter: 'brightness(0) saturate(100%) invert(13%) sepia(21%) saturate(2311%) hue-rotate(159deg) brightness(97%) contrast(92%)'}} alt="Logic" />
              </div>
              <h3 className="text-2xl font-mono font-bold mb-4">Prime Logic</h3>
              <p className="text-oceanic-noir/60 text-lg leading-relaxed">We prioritize high-fidelity model alignment to ensure your agents deliver consistent results across edge cases.</p>
            </div>

            <div>
              <div className="w-16 h-16 bg-white border border-oceanic-noir/10 rounded-2xl shadow-sm mb-6 flex items-center justify-center">
                 <img src="/svg/search.svg" className="w-8 h-8 filter invert" style={{ filter: 'brightness(0) saturate(100%) invert(13%) sepia(21%) saturate(2311%) hue-rotate(159deg) brightness(97%) contrast(92%)'}} alt="Clarity" />
              </div>
              <h3 className="text-2xl font-mono font-bold mb-4">Total Clarity</h3>
              <p className="text-oceanic-noir/60 text-lg leading-relaxed">Gain full observability into how your data is processed, indexed, and retrieved by your AI in real-time dashboards.</p>
            </div>

            <div>
              <div className="w-16 h-16 bg-white border border-oceanic-noir/10 rounded-2xl shadow-sm mb-6 flex items-center justify-center">
                 <img src="/svg/arrow-path.svg" className="w-8 h-8 filter invert" style={{ filter: 'brightness(0) saturate(100%) invert(13%) sepia(21%) saturate(2311%) hue-rotate(159deg) brightness(97%) contrast(92%)'}} alt="Cycles" />
              </div>
              <h3 className="text-2xl font-mono font-bold mb-4">Fast Cycles</h3>
              <p className="text-oceanic-noir/60 text-lg leading-relaxed">Transition from prototype to production in weeks, not months, with our pre-built composable infrastructure frameworks.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
