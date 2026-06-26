import React, { useEffect, useRef, useState } from 'react';

// Custom Animated Gauge Component using SVG
const AnimatedGauge = ({ percentage, label, subLabel, delay = 0 }) => {
  const circleRef = useRef(null);
  const [inView, setInView] = useState(false);
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
      }
    }, { threshold: 0.5 });
    if (circleRef.current) observer.observe(circleRef.current);
    return () => observer.disconnect();
  }, []);

  const strokeDashoffset = inView ? circumference - (percentage / 100) * circumference : circumference;

  return (
    <div ref={circleRef} className="flex flex-col items-center justify-center p-6 bg-white/5 border border-white/10 rounded-2xl relative">
      <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 160 160">
        {/* Track */}
        <circle cx="80" cy="80" r={radius} stroke="rgba(255,255,255,0.1)" strokeWidth="12" fill="none" />
        {/* Animated Progress */}
        <circle 
          cx="80" cy="80" r={radius} 
          stroke="#FFC801" 
          strokeWidth="12" 
          fill="none" 
          strokeLinecap="round"
          style={{
            strokeDasharray: circumference,
            strokeDashoffset: strokeDashoffset,
            transition: `stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`
          }}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center text-center inset-0 pointer-events-none mt-2">
        <span className="text-3xl font-mono font-bold text-arctic-powder">
          {inView ? percentage : 0}{percentage === 99.99 ? '%' : ''}
        </span>
        <span className="text-xs text-mystic-mint uppercase tracking-wider">{label}</span>
      </div>
      <p className="mt-6 text-sm text-mystic-mint/80">{subLabel}</p>
    </div>
  );
};

export const Dashboard = () => {
  return (
    <section className="px-8 md:px-16 py-24 max-w-7xl mx-auto border-t border-white/5 relative">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-mono font-bold mb-6">Real-Time Telemetry</h2>
        <p className="text-mystic-mint text-lg max-w-2xl mx-auto">Monitor agent state, token usage, and system load at millisecond precision.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <AnimatedGauge 
          percentage={98.7} 
          label="System Load" 
          subLabel="Active neural processing across 40 regions."
          delay={100}
        />
        
        <div className="flex flex-col justify-center p-8 bg-white/5 border border-white/10 rounded-2xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-mono font-bold">SLA Response</h3>
            <span className="text-forsythia font-mono">99.99%</span>
          </div>
          {/* Animated Bar Chart */}
          <div className="flex items-end justify-between h-32 gap-2 border-b border-white/10 pb-2">
            {[40, 60, 45, 80, 50, 95, 65, 30].map((height, i) => (
              <div key={i} className="w-full bg-white/10 rounded-t-sm relative group">
                <div 
                  className="absolute bottom-0 left-0 right-0 bg-deep-saffron rounded-t-sm transition-all duration-1000 group-hover:bg-forsythia"
                  style={{ height: `${height}%` }}
                ></div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-mystic-mint/80">Global uptime monitoring and request latency mapping.</p>
        </div>

        <AnimatedGauge 
          percentage={82} 
          label="Growth Vector" 
          subLabel="Efficiency gains and net throughput over 30 days."
          delay={400}
        />
      </div>
    </section>
  );
};
