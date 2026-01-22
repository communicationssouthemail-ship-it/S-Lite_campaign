
import React from 'react';
import { ArrowRight, Phone, Mail } from 'lucide-react';

interface FinalCTAProps {
  onCtaClick: () => void;
}

const FinalCTA: React.FC<FinalCTAProps> = ({ onCtaClick }) => {
  return (
    <section className="bg-white py-24 px-4">
      <div className="max-w-5xl mx-auto bg-cream rounded-[3rem] p-12 md:p-20 text-center border-2 border-orange-cta/10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-orange-cta"></div>
        <div className="space-y-8 relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold text-primary-brown">Ready to Upgrade Your Workplace Coffee?</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Get a personalised quote in under 2 minutes. No obligation, no pressure — just honest advice.
          </p>
          
          <button 
            onClick={onCtaClick}
            className="bg-orange-cta hover:bg-[#d8810a] text-white text-xl font-bold py-6 px-16 rounded-full flex items-center justify-center transition-all transform hover:scale-105 shadow-xl mx-auto group"
          >
            Get Your Free Quote <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <div className="pt-8 flex flex-col items-center space-y-4">
            <p className="text-gray-500 font-medium">Prefer to chat?</p>
            <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
              <a href="tel:03300415435" className="flex items-center gap-2 text-primary-brown font-bold hover:text-orange-cta transition-colors text-lg">
                <Phone className="w-5 h-5" /> 03300 415 435
              </a>
              <a href="mailto:sales@coffeeking.org.uk" className="flex items-center gap-2 text-primary-brown font-bold hover:text-orange-cta transition-colors text-lg">
                <Mail className="w-5 h-5" /> sales@coffeeking.org.uk
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
