import React from 'react';

// Generates a 3D point cloud on a sphere using the Fibonacci lattice (Golden Spiral) method
const generateSpherePoints = (numPoints, radius) => {
  const points = [];
  const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle

  for (let i = 0; i < numPoints; i++) {
    const y = 1 - (i / (numPoints - 1)) * 2; // y goes from 1 to -1
    const r = Math.sqrt(1 - y * y); // radius at y
    const theta = phi * i; // golden angle increment

    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;

    points.push({
      x: x * radius,
      y: y * radius,
      z: z * radius,
    });
  }
  return points;
};

// The "Dragon" Animation Particle Sphere
const ParticleSphere = () => {
  const points = generateSpherePoints(300, 120); // 300 points, radius 120px

  return (
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" style={{ perspective: '800px' }}>
      <div 
        className="relative w-full h-full"
        style={{ 
          transformStyle: 'preserve-3d',
          animation: 'spin3d 20s linear infinite'
        }}
      >
        <style>
          {`
            @keyframes spin3d {
              0% { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
              100% { transform: rotateX(360deg) rotateY(720deg) rotateZ(360deg); }
            }
          `}
        </style>
        
        {points.map((p, i) => (
          <div
            key={i}
            className="absolute top-0 left-0 w-1.5 h-1.5 rounded-full bg-white/40 shadow-[0_0_8px_rgba(255,255,255,0.8)]"
            style={{
              transform: `translate3d(${p.x}px, ${p.y}px, ${p.z}px)`,
              // Add a slight pulse animation to individual particles for the "dragon" scale effect
              animation: `pulse ${(i % 5) + 2}s infinite alternate`,
            }}
          />
        ))}
      </div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <img src="/svg/cube-16-solid.svg" className="w-8 h-8 opacity-80 filter invert" style={{ filter: 'brightness(0) saturate(100%) invert(14%) sepia(21%) saturate(1518%) hue-rotate(159deg) brightness(97%) contrast(92%)'}} alt="Center" />
      </div>
    </div>
  );
};

export const VisualCanvas = () => {
  return (
    <section className="px-8 md:px-16 py-24 max-w-[90rem] mx-auto border-t border-white/5">
      <div className="mb-16">
        <h2 className="text-4xl md:text-5xl font-mono font-bold mb-6">Build Logic at Scale</h2>
        <p className="text-mystic-mint text-lg max-w-2xl">Design, deploy, and manage sophisticated AI workflows through an intuitive visual interface. No complex coding—just pure logic.</p>
      </div>

      <div className="bg-oceanic-noir border border-white/10 rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-2xl relative min-h-[600px]">
        {/* Sidebar Mockup */}
        <div className="w-full md:w-64 border-r border-white/10 bg-white/5 p-6 flex flex-col gap-6">
          <div className="flex gap-2 p-1 bg-black/40 rounded-lg">
            <button className="flex-1 py-2 bg-white/10 text-white text-xs font-bold font-mono rounded">AI AGENT</button>
            <button className="flex-1 py-2 text-mystic-mint hover:bg-white/5 text-xs font-bold font-mono rounded transition-colors">AI CHAT</button>
          </div>
          
          <div>
            <h4 className="text-xs font-mono font-bold text-mystic-mint/60 mb-4 tracking-widest">STACK</h4>
            <div className="grid grid-cols-2 gap-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="aspect-square bg-white/5 rounded-xl border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-forsythia/40 transition-colors cursor-pointer group">
                   <div className="w-6 h-6 rounded-full bg-white/20 group-hover:scale-110 transition-transform"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="flex-1 relative bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/5 via-oceanic-noir to-oceanic-noir overflow-hidden p-8 flex flex-col justify-end">
          {/* Faux Grid Background */}
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.4) 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
          
          {/* The Complex 3D Particle Sphere ("Dragon" Animation) */}
          <ParticleSphere />

          {/* Prompt Input */}
          <div className="relative z-10 bg-black/60 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-2xl flex items-center gap-4">
            <input 
              type="text" 
              placeholder="Ask Daemon AI anything..." 
              className="flex-1 bg-transparent text-white outline-none placeholder:text-mystic-mint/40 font-mono text-sm"
              readOnly
            />
            <div className="flex items-center gap-2">
               <button className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors">
                  <span className="text-xs font-mono text-mystic-mint">+ Tools</span>
               </button>
               <button className="p-2 bg-forsythia text-oceanic-noir rounded-lg hover:bg-deep-saffron transition-colors">
                  <img src="/svg/arrow-path.svg" className="w-4 h-4 filter invert brightness-0" alt="Send" />
               </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
