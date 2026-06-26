import React, { useState } from 'react';

export const CurrencySwitcher = ({ initialCurrency }) => {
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

export const BillingToggle = ({ initialBilling }) => {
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
