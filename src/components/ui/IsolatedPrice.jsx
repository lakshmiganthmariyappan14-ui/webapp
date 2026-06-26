import React, { useEffect, useRef } from 'react';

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

export const IsolatedPrice = ({ tier, initialBilling, initialCurrency }) => {
  const priceRef = useRef(null);

  useEffect(() => {
    const handleUpdate = (e) => {
      if (!priceRef.current) return;
      const { billing, currency } = e.detail;
      const config = PRICING_MATRIX[billing][currency];
      
      let val = config.base * config.regionMultiplier;
      if (tier === 'enterprise') val *= 3;
      if (billing === 'annual') val *= ANNUAL_DISCOUNT;
      
      priceRef.current.textContent = `${config.prefix}${val.toFixed(0)}`;
      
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
