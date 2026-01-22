
import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HowItWorksProps {
  onCtaClick: () => void;
}

const HowItWorks: React.FC<HowItWorksProps> = ({ onCtaClick }) => {
  const steps = [
    {
      num: '01',
      title: 'Get Your Quote',
      desc: "Fill in our quick form. We'll recommend the right setup and send you a clear, no-obligation quote."
    },
    {
      num: '02',
      title: 'We Install',
      desc: 'Our engineers handle everything — delivery, setup, and training. Usually within 48 hours.'
    },
    {
      num: '03',
      title: 'Enjoy Great Coffee',
      desc: "That's it. Fresh barista coffee for your team, every single day. We handle maintenance."
    }
  ];

  return (
    <section className="bg-white py-24 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-20">Up and Running in 3 Simple Steps</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-0.5 bg-grey z-0"></div>
          
          {steps.map((step, i) => (
            <div key={i} className="relative z-10 space-y-6 group">
              <div className="w-20 h-20 bg-white border-2 border-grey group-hover:border-orange-cta rounded-full flex items-center justify-center mx-auto transition-all shadow-md group-hover:shadow-xl">
                <span className="text-3xl font-black text-primary-brown group-hover:text-orange-cta">{step.num}</span>
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">{step.title}</h3>
                <p className="text-gray-500 leading-relaxed max-w-xs mx-auto">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <button 
          onClick={onCtaClick}
          className="bg-orange-cta hover:bg-[#d8810a] text-white text-lg font-bold py-5 px-12 rounded-full flex items-center justify-center transition-all transform hover:scale-105 shadow-lg mx-auto"
        >
          Start With Step 1 <ArrowRight className="ml-2 w-5 h-5" />
        </button>
      </div>
    </section>
  );
};

export default HowItWorks;
