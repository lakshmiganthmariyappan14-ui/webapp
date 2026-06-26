import React from 'react';
import { CurrencySwitcher, BillingToggle } from './ui/IsolatedToggles';
import { IsolatedPrice } from './ui/IsolatedPrice';

export const Pricing = () => (
  <section id="pricing" className="px-8 md:px-16 py-32 max-w-7xl mx-auto border-t border-white/5">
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
);
