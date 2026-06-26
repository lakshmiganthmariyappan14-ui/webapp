import React from 'react';

const features = [
  {
    id: 0,
    title: 'Neural Synthesizer',
    desc: 'Seamlessly generate advanced data pipelines using predictive models running natively on our edge nodes.',
    icon: '/svg/cog-8-tooth.svg',
    colSpan: 'md:col-span-2',
    rowSpan: 'md:row-span-1'
  },
  {
    id: 1,
    title: 'Global Replication',
    desc: 'Distributed database architecture with millisecond latency across 40+ regions globally.',
    icon: '/svg/arrow-path.svg',
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-2'
  },
  {
    id: 2,
    title: 'Real-time Analytics',
    desc: 'Sub-second querying directly on your data lakes with visualization primitives built-in.',
    icon: '/svg/chart-pie.svg',
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-1'
  },
  {
    id: 3,
    title: 'Hyper-scaling',
    desc: 'Autoscaling capabilities powered by reinforcement learning to minimize idle costs.',
    icon: '/svg/arrow-trending-up.svg',
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-1'
  }
];

export const FeaturesBento = ({ activeFeatureIndex, setActiveFeatureIndex, isMobile }) => {
  return (
    <section id="features" className="px-8 md:px-16 py-24 max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="text-3xl md:text-4xl font-mono font-bold text-forsythia mb-4">Architectural Integrity</h2>
        <p className="text-mystic-mint text-lg max-w-xl">Deeply integrated components that work synchronously to deliver sub-millisecond automated actions.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 auto-rows-[250px]">
        {features.map((feature, idx) => {
          const isActive = activeFeatureIndex === feature.id;
          
          if (isMobile) {
            return (
              <div 
                key={feature.id}
                className="border border-white/10 rounded-2xl bg-white/5 backdrop-blur-sm overflow-hidden hover-micro-transition cursor-pointer"
                onClick={() => setActiveFeatureIndex(isActive ? -1 : feature.id)}
              >
                <div className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl ${isActive ? 'bg-forsythia text-oceanic-noir' : 'bg-white/10'}`}>
                      <img src={feature.icon} alt="Icon" className={`w-6 h-6 ${isActive ? 'filter-oceanic' : 'filter-white'}`} style={isActive ? { filter: 'brightness(0) saturate(100%) invert(14%) sepia(21%) saturate(1518%) hue-rotate(159deg) brightness(97%) contrast(92%)'} : { filter: 'brightness(0) saturate(100%) invert(100%) sepia(100%) saturate(0%) hue-rotate(288deg) brightness(102%) contrast(102%)' }} />
                    </div>
                    <h3 className="text-xl font-bold font-mono">{feature.title}</h3>
                  </div>
                  <img src="/svg/chevron-down.svg" alt="Toggle" className={`w-5 h-5 filter-white transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`} style={{ filter: 'brightness(0) saturate(100%) invert(100%) sepia(100%) saturate(0%) hue-rotate(288deg) brightness(102%) contrast(102%)' }} />
                </div>
                <div 
                  className="transition-all duration-400 ease-in-out px-6"
                  style={{ maxHeight: isActive ? '200px' : '0px', opacity: isActive ? 1 : 0, paddingBottom: isActive ? '1.5rem' : '0' }}
                >
                  <p className="text-mystic-mint">{feature.desc}</p>
                </div>
              </div>
            );
          }

          return (
            <div 
              key={feature.id}
              onMouseEnter={() => setActiveFeatureIndex(feature.id)}
              className={`
                group relative rounded-3xl border overflow-hidden p-8 cursor-default
                transition-all duration-400 ease-in-out
                ${feature.colSpan} ${feature.rowSpan}
                ${isActive ? 'bg-nocturnal-expedition/80 border-forsythia/50 shadow-[0_8px_32px_rgba(17,76,90,0.5)] scale-[1.02]' : 'bg-white/5 border-white/10 hover:border-white/20'}
              `}
              style={{ backdropFilter: 'blur(12px)' }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br from-forsythia/10 to-transparent opacity-0 transition-opacity duration-400 ${isActive ? 'opacity-100' : ''}`}></div>
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-4 rounded-2xl transition-colors duration-400 ${isActive ? 'bg-forsythia' : 'bg-white/10'}`}>
                    <img src={feature.icon} alt="Icon" className={`w-8 h-8 transition-all duration-400`} style={isActive ? { filter: 'brightness(0) saturate(100%) invert(14%) sepia(21%) saturate(1518%) hue-rotate(159deg) brightness(97%) contrast(92%)'} : { filter: 'brightness(0) saturate(100%) invert(100%) sepia(100%) saturate(0%) hue-rotate(288deg) brightness(102%) contrast(102%)' }} />
                  </div>
                  <img src="/svg/link-solid.svg" alt="Link" className={`w-5 h-5 transition-all duration-400 ${isActive ? 'opacity-100 translate-x-0 translate-y-0 filter-forsythia' : 'opacity-0 -translate-x-2 translate-y-2 filter-white'}`} style={isActive ? { filter: 'brightness(0) saturate(100%) invert(80%) sepia(85%) saturate(738%) hue-rotate(352deg) brightness(101%) contrast(106%)'} : { filter: 'brightness(0) saturate(100%) invert(100%) sepia(100%) saturate(0%) hue-rotate(288deg) brightness(102%) contrast(102%)' }} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold font-mono mb-3">{feature.title}</h3>
                  <p className={`text-mystic-mint text-lg transition-all duration-400 ${isActive ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-80'}`}>
                    {feature.desc}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
