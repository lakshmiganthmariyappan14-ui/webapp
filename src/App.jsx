import React, { useState, useEffect, useRef } from 'react';

// -----------------------------------------------------------------------------
// 1. Core Data Matrix (Feature 1)
// -----------------------------------------------------------------------------
const PRICING_MATRIX = {
  monthly: {
    INR: { base: 2000, regionMultiplier: 1, prefix: '₹' },
    USD: { base: 29, regionMultiplier: 1.2, prefix: '$' },
    EUR: { base: 25, regionMultiplier: 1.1, prefix: '€' }
  },
  annual: {
    INR: { base: 2000, regionMultiplier: 1, prefix: '₹' },
    USD: { base: 29, regionMultiplier: 1.2, prefix: '$' },
    EUR: { base: 25, regionMultiplier: 1.1, prefix: '€' }
  }
};
const ANNUAL_DISCOUNT = 0.8;

// -----------------------------------------------------------------------------
// 2. Isolated Price Component (Zero Re-render Rule)
// -----------------------------------------------------------------------------
const IsolatedPrice = ({ tier, initialBilling, initialCurrency }) => {
  const priceRef = useRef(null);

  useEffect(() => {
    const handleUpdate = (e) => {
      if (!priceRef.current) return;
      const { billing, currency } = e.detail;
      const config = PRICING_MATRIX[billing][currency];
      
      let val = config.base * config.regionMultiplier;
      // Pro tier is base, Enterprise is 3x
      if (tier === 'enterprise') val *= 3;
      if (billing === 'annual') val *= ANNUAL_DISCOUNT;
      
      // Update DOM directly bypassing React render cycle
      priceRef.current.textContent = `${config.prefix}${val.toFixed(0)}`;
      
      // Add a subtle bump animation natively via WAAPI
      priceRef.current.animate([
        { transform: 'scale(1)', opacity: 0.8 },
        { transform: 'scale(1.05)', opacity: 1 },
        { transform: 'scale(1)', opacity: 1 }
      ], { duration: 300, easing: 'ease-out' });
    };

    window.addEventListener('pricing-event', handleUpdate);
    handleUpdate({ detail: { billing: initialBilling, currency: initialCurrency } });
    
    return () => window.removeEventListener('pricing-event', handleUpdate);
  }, [tier]);

  return <span ref={priceRef} className="text-4xl md:text-6xl font-mono font-bold text-forsythia"></span>;
};


// -----------------------------------------------------------------------------
// 3. Isolated Toggles to prevent global re-renders
// -----------------------------------------------------------------------------
const CurrencySwitcher = ({ initialCurrency }) => {
  const [currency, setCurrency] = useState(initialCurrency);
  
  const handleCurrency = (curr) => {
    setCurrency(curr);
    window.dispatchEvent(new CustomEvent('pricing-event-trigger', { detail: { type: 'currency', value: curr } }));
  };

  return (
    <div className="flex p-1.5 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
      {['USD', 'EUR', 'INR'].map((curr) => (
        <button
          key={curr}
          onClick={() => handleCurrency(curr)}
          className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-all duration-200 ${currency === curr ? 'bg-nocturnal-expedition text-forsythia shadow-lg' : 'text-mystic-mint hover:text-white hover:bg-white/5'}`}
        >
          {curr}
        </button>
      ))}
    </div>
  );
};

const BillingToggle = ({ initialBilling }) => {
  const [billing, setBilling] = useState(initialBilling);

  const handleBilling = (bill) => {
    setBilling(bill);
    window.dispatchEvent(new CustomEvent('pricing-event-trigger', { detail: { type: 'billing', value: bill } }));
  };

  return (
    <div className="flex p-1.5 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm relative overflow-hidden">
      <div 
        className="absolute top-1.5 bottom-1.5 w-[120px] bg-forsythia rounded-lg transition-transform duration-300 ease-out shadow-[0_0_15px_rgba(255,200,1,0.3)]"
        style={{ transform: billing === 'monthly' ? 'translateX(0)' : 'translateX(100%)' }}
      ></div>
      <button
        onClick={() => handleBilling('monthly')}
        className={`w-[120px] relative z-10 px-6 py-2.5 rounded-lg text-sm font-bold transition-colors duration-200 ${billing === 'monthly' ? 'text-oceanic-noir' : 'text-mystic-mint hover:text-white'}`}
      >
        Monthly
      </button>
      <button
        onClick={() => handleBilling('annual')}
        className={`w-[120px] relative z-10 px-6 py-2.5 rounded-lg text-sm font-bold transition-colors duration-200 flex items-center justify-center gap-2 ${billing === 'annual' ? 'text-oceanic-noir' : 'text-mystic-mint hover:text-white'}`}
      >
        Annual <span className={`text-[10px] px-1.5 py-0.5 rounded-sm ${billing === 'annual' ? 'bg-oceanic-noir text-forsythia' : 'bg-deep-saffron text-oceanic-noir'}`}>-20%</span>
      </button>
    </div>
  );
};


// -----------------------------------------------------------------------------
// 4. Main Landing Page Application
// -----------------------------------------------------------------------------
export default function App() {
  // Bento Context Lock State
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  
  // Handle global pricing state independently outside the react render cycle
  useEffect(() => {
    let currentBilling = 'monthly';
    let currentCurrency = 'USD';
    
    const handleTrigger = (e) => {
      if (e.detail.type === 'billing') currentBilling = e.detail.value;
      if (e.detail.type === 'currency') currentCurrency = e.detail.value;
      
      window.dispatchEvent(new CustomEvent('pricing-event', {
        detail: { billing: currentBilling, currency: currentCurrency }
      }));
    };
    
    window.addEventListener('pricing-event-trigger', handleTrigger);
    return () => window.removeEventListener('pricing-event-trigger', handleTrigger);
  }, []);

  // Handle Resize for Context Lock (Bento-to-Accordion)
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile(); // Initial check
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);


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

  return (
    <div className="min-h-screen bg-oceanic-noir text-arctic-powder font-sans selection:bg-forsythia selection:text-oceanic-noir">
      
      {/* Decorative Gradients */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-nocturnal-expedition rounded-full blur-[120px] opacity-60"></div>
        <div className="absolute top-1/3 -left-40 w-[30rem] h-[30rem] bg-mystic-mint rounded-full blur-[150px] opacity-10"></div>
        <div className="absolute -bottom-20 right-1/4 w-[25rem] h-[25rem] bg-deep-saffron rounded-full blur-[120px] opacity-20"></div>
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <header className="flex justify-between items-center py-6 px-8 md:px-16 border-b border-white/5 backdrop-blur-md sticky top-0 z-50">
          <div className="flex items-center gap-3">
            <img src="/svg/cube-16-solid.svg" alt="Logo" className="w-8 h-8 filter invert sepia saturate-200 hue-rotate-180" style={{ filter: 'brightness(0) saturate(100%) invert(80%) sepia(85%) saturate(738%) hue-rotate(352deg) brightness(101%) contrast(106%)'}} />
            <span className="font-mono font-bold text-xl tracking-tight text-mystic-mint">NEXUS<span className="text-forsythia">.AI</span></span>
          </div>
          <nav className="hidden md:flex gap-8 font-medium text-sm text-mystic-mint">
            <a href="#features" className="hover:text-forsythia hover-micro-transition">Features</a>
            <a href="#pricing" className="hover:text-forsythia hover-micro-transition">Pricing</a>
            <a href="#docs" className="hover:text-forsythia hover-micro-transition">Documentation</a>
          </nav>
          <button className="px-5 py-2.5 bg-forsythia text-oceanic-noir font-bold rounded-lg hover:bg-deep-saffron hover:shadow-[0_0_20px_rgba(255,200,1,0.4)] hover-micro-transition transform hover:-translate-y-0.5">
            Start Building
          </button>
        </header>

        {/* Hero Section */}
        <main className="px-8 md:px-16 pt-32 pb-24 max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm shadow-xl">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-forsythia opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-forsythia"></span>
            </span>
            <span className="text-xs font-mono text-mystic-mint uppercase tracking-wider">Engine v2.0 is Live</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-mono font-extrabold mb-8 leading-tight tracking-tighter">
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
              <img src="/svg/search.svg" alt="Search" className="w-5 h-5 filter invert opacity-70" />
              Read Documentation
            </button>
          </div>
        </main>

        {/* Feature Showcase: Bento-to-Accordion */}
        <section id="features" className="px-8 md:px-16 py-24 max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-mono font-bold text-forsythia mb-4">Architectural Integrity</h2>
            <p className="text-mystic-mint text-lg max-w-xl">Deeply integrated components that work synchronously to deliver sub-millisecond automated actions.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 auto-rows-[250px]">
            {features.map((feature, idx) => {
              const isActive = activeFeatureIndex === feature.id;
              
              // Mobile Accordion Styles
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

              // Desktop Bento Grid Styles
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

        {/* Pricing Matrix (Isolated Reflows) */}
        <section id="pricing" className="px-8 md:px-16 py-24 max-w-7xl mx-auto border-t border-white/5">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-mono font-bold mb-6">Performance Isolated Pricing</h2>
            <p className="text-mystic-mint text-lg max-w-2xl mx-auto">Predictable scaling without the DOM thrashing.</p>
          </div>

          <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-16">
            <CurrencySwitcher initialCurrency="USD" />
            <BillingToggle initialBilling="monthly" />
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Pro Tier */}
            <div className="p-1 bg-gradient-to-br from-white/10 to-white/5 rounded-3xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-forsythia/0 to-forsythia/0 group-hover:from-forsythia/10 transition-colors duration-500"></div>
              <div className="bg-oceanic-noir p-10 rounded-[1.4rem] h-full relative z-10 flex flex-col">
                <h3 className="text-2xl font-mono font-bold text-white mb-2">Pro Engine</h3>
                <p className="text-mystic-mint mb-8">For scaling startups and agile teams.</p>
                <div className="mb-8 flex items-baseline gap-2">
                  <IsolatedPrice tier="pro" initialBilling="monthly" initialCurrency="USD" />
                  <span className="text-mystic-mint text-lg">/mo</span>
                </div>
                <ul className="space-y-4 mb-10 flex-grow">
                  {['100k Executions', '99.9% SLA', 'Edge Node deployment', 'Community Support'].map(feature => (
                    <li key={feature} className="flex items-center gap-3 text-mystic-mint">
                      <div className="bg-mystic-mint/10 p-1 rounded-full">
                        <img src="/svg/chevron-up-solid.svg" className="w-3 h-3 rotate-90" style={{ filter: 'brightness(0) saturate(100%) invert(80%) sepia(85%) saturate(738%) hue-rotate(352deg) brightness(101%) contrast(106%)'}} alt="check" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="w-full py-4 rounded-xl border border-white/20 text-white font-bold hover:bg-white/5 transition-colors duration-200">
                  Select Pro
                </button>
              </div>
            </div>

            {/* Enterprise Tier */}
            <div className="p-1 bg-gradient-to-br from-forsythia to-deep-saffron rounded-3xl relative overflow-hidden transform md:-translate-y-4 shadow-[0_20px_50px_rgba(255,200,1,0.15)]">
              <div className="absolute top-0 right-0 bg-oceanic-noir text-forsythia text-xs font-bold px-4 py-1.5 rounded-bl-xl z-20 border-b border-l border-forsythia/30">
                RECOMMENDED
              </div>
              <div className="bg-oceanic-noir p-10 rounded-[1.4rem] h-full relative z-10 flex flex-col border border-forsythia/20">
                <h3 className="text-2xl font-mono font-bold text-forsythia mb-2">Enterprise Core</h3>
                <p className="text-mystic-mint mb-8">Dedicated compute for mission-critical apps.</p>
                <div className="mb-8 flex items-baseline gap-2">
                  <IsolatedPrice tier="enterprise" initialBilling="monthly" initialCurrency="USD" />
                  <span className="text-mystic-mint text-lg">/mo</span>
                </div>
                <ul className="space-y-4 mb-10 flex-grow">
                  {['Unlimited Executions', '99.999% SLA', 'VPC Peering', 'Dedicated AI Architect'].map(feature => (
                    <li key={feature} className="flex items-center gap-3 text-white">
                      <div className="bg-forsythia/20 p-1 rounded-full">
                        <img src="/svg/chevron-up-solid.svg" className="w-3 h-3 rotate-90" style={{ filter: 'brightness(0) saturate(100%) invert(80%) sepia(85%) saturate(738%) hue-rotate(352deg) brightness(101%) contrast(106%)'}} alt="check" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="w-full py-4 rounded-xl bg-forsythia text-oceanic-noir font-bold hover:bg-deep-saffron transition-colors duration-200 shadow-[0_0_20px_rgba(255,200,1,0.2)] hover:shadow-[0_0_30px_rgba(255,153,50,0.4)]">
                  Deploy Enterprise
                </button>
              </div>
            </div>
          </div>
        </section>
        
        {/* Footer */}
        <footer className="border-t border-white/5 mt-20 pt-12 pb-24 px-8 md:px-16 text-center text-mystic-mint/60 text-sm">
          <p>© 2026 Nexus AI. Built for the Next-Gen Speed Run.</p>
        </footer>
      </div>
    </div>
  );
}
