
import React from 'react';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Questionnaire from './components/Questionnaire';
import ProductDetails from './components/ProductDetails';
import WhatsIncluded from './components/WhatsIncluded';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

const App: React.FC = () => {
  const scrollToQuote = () => {
    const element = document.getElementById('quote-section');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-white">
      <Hero onCtaClick={scrollToQuote} />
      <TrustBar />
      <section id="quote-section">
        <Questionnaire />
      </section>
      <ProductDetails onCtaClick={scrollToQuote} />
      <WhatsIncluded onCtaClick={scrollToQuote} />
      <HowItWorks onCtaClick={scrollToQuote} />
      <Testimonials />
      <FAQ />
      <FinalCTA onCtaClick={scrollToQuote} />
      <Footer />
    </div>
  );
};

export default App;
