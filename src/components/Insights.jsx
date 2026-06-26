import React from 'react';

export const Insights = () => {
  return (
    <section className="bg-arctic-powder text-oceanic-noir py-32 px-8 md:px-16 border-t border-mystic-mint/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16">
          
          {/* Header Area */}
          <div className="md:w-1/3">
            <h4 className="font-mono text-sm font-bold tracking-widest text-oceanic-noir/50 mb-8 border-b border-oceanic-noir/10 pb-4">ARTICLES</h4>
            <h2 className="text-5xl md:text-6xl tracking-tight leading-none mb-8">Insights on neural logic</h2>
            <p className="text-lg text-oceanic-noir/70 max-w-sm">Deep dives into AI architecture, agent automation, and the future of enterprise intelligence. Stay ahead of the neural curve.</p>
          </div>
          
          {/* Article Grid */}
          <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Featured Main Article */}
            <div className="md:col-span-2 group cursor-pointer">
              <div className="aspect-[21/9] bg-oceanic-noir rounded-xl overflow-hidden mb-6 relative">
                {/* Simulated Image via CSS Gradient */}
                <div className="absolute inset-0 bg-gradient-to-tr from-nocturnal-expedition via-oceanic-noir to-deep-saffron opacity-80 group-hover:scale-105 transition-transform duration-700 ease-out"></div>
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent mix-blend-overlay"></div>
                <h3 className="absolute bottom-8 left-8 right-8 text-3xl font-medium text-white group-hover:-translate-y-2 transition-transform duration-500">What It Takes to Turn AI Into a Business Asset</h3>
              </div>
              <div className="flex gap-4 font-mono text-sm text-oceanic-noir/50 uppercase">
                <span>Apr 29, 2026</span>
                <span>•</span>
                <span>8 Mins Read</span>
              </div>
            </div>

            {/* Smaller Articles */}
            <div className="group cursor-pointer">
              <div className="aspect-video bg-mystic-mint rounded-xl overflow-hidden mb-4 relative">
                 <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent z-10"></div>
                 <div className="w-full h-full bg-nocturnal-expedition group-hover:scale-105 transition-transform duration-700 ease-out flex items-center justify-center">
                   <div className="w-20 h-20 border border-white/20 rotate-45"></div>
                 </div>
              </div>
              <h3 className="text-xl font-medium mb-3 group-hover:text-nocturnal-expedition transition-colors">Why Your AI Outputs Feel Inconsistent</h3>
              <div className="font-mono text-xs text-oceanic-noir/50 uppercase">Apr 29, 2026 • 3 Mins Read</div>
            </div>

            <div className="group cursor-pointer">
              <div className="aspect-video bg-mystic-mint rounded-xl overflow-hidden mb-4 relative">
                 <div className="w-full h-full bg-oceanic-noir group-hover:scale-105 transition-transform duration-700 ease-out flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full border border-white/20"></div>
                    <div className="w-24 h-24 rounded-full border border-white/10 absolute"></div>
                 </div>
              </div>
              <h3 className="text-xl font-medium mb-3 group-hover:text-nocturnal-expedition transition-colors">From Prompting to Systems: The Real Shift in AI</h3>
              <div className="font-mono text-xs text-oceanic-noir/50 uppercase">Apr 29, 2026 • 2 Mins Read</div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};
