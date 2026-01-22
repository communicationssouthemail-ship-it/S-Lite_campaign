
import React from 'react';
import { X, ArrowRight } from 'lucide-react';

interface ExitIntentProps {
  onClose: () => void;
  onCtaClick: () => void;
}

const ExitIntent: React.FC<ExitIntentProps> = ({ onClose, onCtaClick }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-primary-brown/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-[2.5rem] max-w-lg w-full p-10 relative shadow-2xl animate-pop-in">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-light-grey transition-colors"
        >
          <X className="w-6 h-6 text-gray-400" />
        </button>

        <div className="text-center space-y-6">
          <span className="text-sm font-bold tracking-widest text-orange-cta uppercase">
            BEFORE YOU GO...
          </span>
          <h2 className="text-4xl font-bold text-primary-brown leading-tight">Wait! Get a Better Workplace Deal.</h2>
          <p className="text-gray-600 leading-relaxed">
            Get a free, no-obligation quote in just 2 minutes. We'll show you exactly what the S-Lite would cost for your workplace.
          </p>
          
          <div className="pt-4 space-y-4">
            <button 
              onClick={onCtaClick}
              className="w-full bg-orange-cta hover:bg-[#d8810a] text-white text-lg font-bold py-5 rounded-full flex items-center justify-center shadow-xl transition-transform hover:scale-105"
            >
              Get My Quote <ArrowRight className="ml-2 w-5 h-5" />
            </button>
            <button 
              onClick={onClose}
              className="text-gray-400 text-sm hover:text-gray-600 transition-colors"
            >
              No thanks, I'm not interested in better coffee
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExitIntent;
