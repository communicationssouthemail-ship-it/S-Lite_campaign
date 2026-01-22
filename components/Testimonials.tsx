
import React from 'react';
import { Star } from 'lucide-react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      quote: "The team loves it. We've cut our coffee shop runs in half and the quality is genuinely better than most high street cafés.",
      author: "Sarah",
      role: "Office Manager",
      loc: "Manchester"
    },
    {
      quote: "Installation was seamless. The engineer was in and out in under an hour, and the machine has been faultless ever since.",
      author: "James",
      role: "Facilities Manager",
      loc: "London"
    },
    {
      quote: "We tried a few office coffee solutions before. This is the first one that actually gets used. The coffee is that good.",
      author: "Rachel",
      role: "HR Director",
      loc: "Birmingham"
    }
  ];

  return (
    <section className="bg-cream py-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center space-y-16">
        <h2 className="text-4xl md:text-6xl font-bold">Trusted by Teams Across the UK</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white p-10 rounded-[2.5rem] shadow-xl text-left space-y-6 relative transition-transform hover:-translate-y-2">
              <div className="flex gap-1">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 fill-orange-cta text-orange-cta" />)}
              </div>
              <p className="text-lg italic text-[#3E342F]/90 leading-relaxed">
                "{r.quote}"
              </p>
              <div className="pt-4 border-t border-grey">
                <p className="font-bold text-primary-brown">— {r.author}</p>
                <p className="text-sm text-gray-500">{r.role}, {r.loc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
