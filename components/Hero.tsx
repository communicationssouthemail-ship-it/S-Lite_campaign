
import React from 'react';
import { ArrowRight, Check, Phone } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <section className="bg-white py-8 md:py-20 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header/Logo Area */}
        <div className="flex justify-start mb-12 md:mb-20">
          <div className="flex items-center gap-3">
             <img
               src="/images/coffee-king-logo.png"
               alt="Coffee King"
               className="h-12 md:h-16 w-auto"
             />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <span className="text-sm font-bold tracking-widest text-primary-brown uppercase">
              FOR MODERN WORKPLACES
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-[#3E342F] leading-[1.1] tracking-tight">
              Barista Coffee. <br />
              <span className="text-[#F4920B]">Zero Hassle.</span>
            </h1>
            <p className="text-xl text-[#3E342F]/80 max-w-lg leading-relaxed font-semibold">
              The La Cimbali S-Lite bean-to-cup machine — professionally installed, fully supported, and built for performance.
            </p>
            <div className="space-y-1">
              <p className="text-2xl font-black text-primary-brown">Own this machine from just £3.40 per day</p>
              <p className="text-sm text-gray-500 italic font-medium">Business leasing available</p>
            </div>
            
            <div className="flex flex-col space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={onCtaClick}
                  className="bg-orange-cta hover:bg-[#d8810a] text-white text-lg font-bold py-4 px-10 rounded-full flex items-center justify-center transition-all transform hover:scale-105 shadow-lg w-full sm:w-fit"
                >
                  Get Your Free Quote <ArrowRight className="ml-2 w-5 h-5" />
                </button>
                <a
                  href="tel:03300415435"
                  className="bg-white border-2 border-primary-brown text-primary-brown hover:bg-light-grey text-lg font-bold py-4 px-10 rounded-full flex items-center justify-center transition-all transform hover:scale-105 w-full sm:w-fit"
                >
                  <Phone className="mr-2 w-5 h-5" /> Call 03300 415 435
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-gray-500 font-bold">
                <span className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-1" /> No obligation</span>
                <span className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-1" /> 2-minute form</span>
                <span className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-1" /> Expert Support</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-cream rounded-full opacity-50 z-0 blur-3xl"></div>
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl transition-transform hover:scale-[1.01] duration-500">
              <img 
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1200" 
                alt="La Cimbali S-Lite in a modern office"
                className="w-full h-auto object-cover min-h-[450px]"
              />
              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur p-5 rounded-2xl shadow-xl border border-white/20">
                <p className="text-primary-brown font-black text-sm uppercase tracking-wider">Premium Office Solution</p>
                <p className="text-xs text-gray-600 font-bold mt-1">Request your free site survey today</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
