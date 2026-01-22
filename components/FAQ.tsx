
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ: React.FC = () => {
  const faqs = [
    {
      q: "How much does it really cost?",
      a: "Own this machine from just £3.40 per day on a business lease. This includes the machine, installation, and ongoing support. Coffee beans are supplied separately — we'll include pricing in your personalised quote."
    },
    {
      q: "What if the machine breaks down?",
      a: "We've got you covered. Our support package includes emergency callouts and repairs at no extra cost. Most issues are resolved within 48 hours."
    },
    {
      q: "Is there a long contract?",
      a: "We offer flexible terms to suit your business. Typical leases run 12–36 months, but we're happy to discuss what works for you."
    },
    {
      q: "How long does installation take?",
      a: "Usually under an hour. Our engineers handle everything — delivery, setup, connection, and training your team. Most installations happen within 48 hours of order confirmation."
    },
    {
      q: "What about maintenance?",
      a: "The S-Lite has automatic cleaning cycles, so day-to-day maintenance is minimal. We also provide regular servicing as part of your package to keep everything running smoothly."
    },
    {
      q: "Can we try before we commit?",
      a: "We're confident you'll love the S-Lite, but we understand you might want to see it in action first. Get in touch and we can arrange demos depending on location."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-24 px-4">
      <div className="max-w-3xl mx-auto space-y-12">
        <h2 className="text-4xl md:text-5xl font-bold text-center">Common Questions</h2>
        
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-grey rounded-2xl overflow-hidden">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-light-grey transition-colors"
              >
                <span className="text-lg font-bold text-primary-brown">{faq.q}</span>
                {openIndex === i ? <ChevronUp className="w-5 h-5 text-orange-cta" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
              </button>
              {openIndex === i && (
                <div className="p-6 pt-0 text-gray-600 leading-relaxed animate-fade-in">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
