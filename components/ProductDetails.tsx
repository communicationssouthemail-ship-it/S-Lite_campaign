
import React from 'react';
import { ArrowRight, Coffee, Zap, Wrench, Maximize, Milk, Target } from 'lucide-react';

interface ProductDetailsProps {
  onCtaClick: () => void;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ onCtaClick }) => {
  const features = [
    { icon: <Coffee className="w-6 h-6" />, title: 'Bean-to-Cup', detail: 'Fresh-ground coffee every time' },
    { icon: <Zap className="w-6 h-6" />, title: 'One-Touch', detail: 'No barista training required' },
    { icon: <Wrench className="w-6 h-6" />, title: 'Self-Cleaning', detail: 'Automatic rinse cycles' },
    { icon: <Maximize className="w-6 h-6" />, title: 'Compact', detail: 'Fits any kitchen space' },
    { icon: <Milk className="w-6 h-6" />, title: 'Fresh Milk', detail: 'Uses fresh milk only' },
    { icon: <Target className="w-6 h-6" />, title: 'Customisable', detail: 'Strength & temperature' },
  ];

  return (
    <section className="bg-white py-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="order-2 lg:order-1">
          <div className="relative">
             <div className="absolute -bottom-6 -left-6 w-full h-full bg-cream rounded-3xl -z-10"></div>
             <img
                src="/images/slite-machine.png"
                alt="La Cimbali S-Lite Machine"
                className="rounded-3xl shadow-2xl w-full h-[600px] object-contain bg-white p-8"
              />
          </div>
        </div>

        <div className="order-1 lg:order-2 space-y-8">
          <div className="space-y-4">
            <span className="text-sm font-bold tracking-widest text-primary-brown uppercase">
              THE LA CIMBALI S-LITE
            </span>
            <h2 className="text-5xl md:text-6xl font-black tracking-tight leading-tight text-[#3E342F]">Built for Busy Workplaces</h2>
            <p className="text-lg text-gray-600 leading-relaxed font-medium">
              The S-Lite isn't just another office coffee machine. It's a compact, commercial-grade bean-to-cup system designed to deliver café-quality coffee — cup after cup, day after day.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed font-medium">
              One-touch operation means anyone can use it. Self-cleaning technology keeps maintenance to a minimum. And with Coffee King's full support package, you'll never have to worry about breakdowns or repairs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12 pt-4">
            {features.map((f, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="bg-cream p-3 rounded-xl text-primary-brown">
                  {f.icon}
                </div>
                <div>
                  <h4 className="font-black text-[#3E342F] uppercase text-sm tracking-wide">{f.title}</h4>
                  <p className="text-sm text-gray-500 font-medium">{f.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <button 
            onClick={onCtaClick}
            className="bg-orange-cta hover:bg-[#d8810a] text-white text-lg font-bold py-5 px-10 rounded-full flex items-center justify-center transition-all transform hover:scale-105 shadow-lg w-full md:w-fit"
          >
            Get Your Free Quote <ArrowRight className="ml-2 w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
