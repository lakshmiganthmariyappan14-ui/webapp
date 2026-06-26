import React, { useState } from 'react';

const faqs = [
  {
    q: 'Who is this template designed for?',
    a: 'Armory is designed for enterprise engineering teams looking to deploy custom autonomous AI agents without managing the underlying neural infrastructure.'
  },
  {
    q: 'Does Nexus provide pre-built agents?',
    a: 'Yes. Our platform includes 50+ pre-trained agent primitives for common data workflows, customer support, and internal operations.'
  },
  {
    q: 'How does it differ from a standard chatbot?',
    a: 'Standard chatbots follow rigid decision trees. Our agents utilize reinforcement learning and dynamic context windows to solve multi-step problems autonomously.'
  },
  {
    q: 'Can I use my own custom domain?',
    a: 'Absolutely. Enterprise tier customers can white-label all agent interfaces and route traffic through custom domains with automatic SSL.'
  },
  {
    q: 'Is there a limit to how many agents I can build?',
    a: 'There are no hard limits on the number of agents. Billing is strictly calculated based on total neural token throughput and edge node compute time.'
  }
];

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(1); // Second item open by default

  return (
    <section className="bg-arctic-powder text-oceanic-noir py-32 px-8 md:px-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16">
        
        {/* Left Column */}
        <div className="md:w-1/3">
          <h2 className="text-5xl md:text-6xl tracking-tighter leading-none mb-8">Common inquiries</h2>
          <p className="text-lg text-oceanic-noir/70 mb-12">Everything you need to know about deploying, scaling, and securing your neural agents with Nexus. Can't find an answer?</p>
          <button className="px-8 py-4 bg-oceanic-noir text-arctic-powder font-mono font-bold text-sm flex items-center gap-4 hover:bg-nocturnal-expedition transition-colors">
            <img src="/svg/arrow-path.svg" className="w-4 h-4 filter invert" style={{ filter: 'brightness(0) saturate(100%) invert(100%) sepia(100%) saturate(0%) hue-rotate(288deg) brightness(102%) contrast(102%)' }} alt="Icon" />
            Contact Us
          </button>
        </div>
        
        {/* Right Column Accordion */}
        <div className="md:w-2/3 border-t border-oceanic-noir/10">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div 
                key={i} 
                className="border-b border-oceanic-noir/10 py-6 cursor-pointer group"
                onClick={() => setOpenIndex(isOpen ? -1 : i)}
              >
                <div className="flex justify-between items-center gap-8">
                  <div className="flex items-center gap-6">
                    <div className="w-6 h-6 flex items-center justify-center text-oceanic-noir/40 group-hover:text-oceanic-noir transition-colors">
                       <img src="/svg/cog-8-tooth.svg" className="w-5 h-5 opacity-40 group-hover:opacity-100 transition-opacity" style={{ filter: 'brightness(0) saturate(100%) invert(13%) sepia(21%) saturate(2311%) hue-rotate(159deg) brightness(97%) contrast(92%)'}} alt="Q" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-medium">{faq.q}</h3>
                  </div>
                  <div className="w-8 h-8 rounded-full border border-oceanic-noir/20 flex items-center justify-center shrink-0">
                    <div className={`w-3 h-[1px] bg-oceanic-noir transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}></div>
                    <div className={`w-3 h-[1px] bg-oceanic-noir absolute transition-transform duration-300 ${isOpen ? 'rotate-0 opacity-0' : 'rotate-90'}`}></div>
                  </div>
                </div>
                <div 
                  className="transition-all duration-400 ease-in-out pl-12 pr-8"
                  style={{ maxHeight: isOpen ? '200px' : '0px', opacity: isOpen ? 1 : 0, overflow: 'hidden' }}
                >
                  <p className="text-oceanic-noir/60 text-lg pt-4 pb-2">{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
