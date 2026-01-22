
import React from 'react';
import { ArrowRight } from 'lucide-react';

interface StickyCTAProps {
  onCtaClick: () => void;
}

const StickyCTA: React.FC<StickyCTAProps> = ({ onCtaClick }) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 p-4 bg-white/80 backdrop-blur-md border-t border-grey animate-slide-up">
      <button 
        onClick={onCtaClick}
        className="w-full bg-orange-cta hover:bg-[#d8810a] text-white text-lg font-bold py-4 rounded-full flex items-center justify-center shadow-2xl"
      >
        Get Your Free Quote <ArrowRight className="ml-2 w-5 h-5" />
      </button>
    </div>
  );
};

export default StickyCTA;
