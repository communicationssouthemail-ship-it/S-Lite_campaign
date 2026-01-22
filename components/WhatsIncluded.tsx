
import React from 'react';
import { Check } from 'lucide-react';

interface WhatsIncludedProps {
  onCtaClick: () => void;
}

const WhatsIncluded: React.FC<WhatsIncludedProps> = ({ onCtaClick }) => {
  const items = [
    'La Cimbali S-Lite bean-to-cup machine',
    'Free professional installation',
    'Full training for your team',
    'Ongoing maintenance & support',
    'Emergency callout service',
    'Premium Coffee King beans supplied',
  ];

  return (
    <section className="bg-primary-brown py-24 px-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-cta/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cream/5 rounded-full blur-[100px] -ml-48 -mb-48"></div>
      
      <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
        <div className="space-y-4">
          <span className="text-sm font-bold tracking-widest text-orange-cta uppercase">
            THE FULL PACKAGE
          </span>
          <h2 className="text-5xl md:text-6xl font-bold text-white">Everything You Need. Nothing You Don't.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-2xl mx-auto">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-3 text-white">
              <div className="bg-orange-cta/20 p-1 rounded-full">
                <Check className="w-5 h-5 text-orange-cta" />
              </div>
              <span className="text-lg font-medium">{item}</span>
            </div>
          ))}
        </div>

        <div className="space-y-8 pt-8">
          <div className="bg-orange-cta inline-block px-12 py-6 rounded-3xl shadow-xl transform rotate-2">
            <p className="text-white text-sm font-bold uppercase tracking-widest opacity-80">OWN IT FROM JUST</p>
            <p className="text-white text-5xl font-black">£3.40 /day</p>
            <p className="text-white text-xs mt-2 opacity-90">Business leasing available</p>
          </div>

          <div>
            <button 
              onClick={onCtaClick}
              className="bg-white hover:bg-cream text-primary-brown text-lg font-bold py-5 px-12 rounded-full transition-all transform hover:scale-105 shadow-xl w-full md:w-fit"
            >
              Get Your Free Quote →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatsIncluded;
