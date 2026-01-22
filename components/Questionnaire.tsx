
import React, { useState } from 'react';
import { ArrowRight, ChevronRight, ChevronLeft, CheckCircle2 } from 'lucide-react';
import { FormStep, QuestionnaireData } from '../types';

const Questionnaire: React.FC = () => {
  const [step, setStep] = useState<FormStep>(FormStep.PEOPLE);
  const [data, setData] = useState<QuestionnaireData>({
    peopleCount: '',
    coffeeCount: '',
    priorities: [],
    businessName: '',
    userName: '',
    email: '',
    phone: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const nextStep = () => setStep(prev => (prev + 1) as FormStep);
  const prevStep = () => setStep(prev => (prev - 1) as FormStep);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('https://formspree.io/f/xqeedpog', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: data.email,
          name: data.userName,
          businessName: data.businessName,
          phone: data.phone,
          peopleCount: data.peopleCount,
          coffeeCount: data.coffeeCount,
          priorities: data.priorities.join(', '),
          _subject: `New S-Lite Quote Request from ${data.businessName}`,
        }),
      });

      if (response.ok) {
        nextStep(); // Move to success step
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      setSubmitError('Something went wrong. Please try again or call us at 03300 415 435');
    } finally {
      setIsSubmitting(false);
    }
  };

  const togglePriority = (p: string) => {
    setData(prev => ({
      ...prev,
      priorities: prev.priorities.includes(p) 
        ? prev.priorities.filter(item => item !== p)
        : [...prev.priorities, p]
    }));
  };

  const isStepValid = () => {
    switch(step) {
      case FormStep.PEOPLE: return !!data.peopleCount;
      case FormStep.COFFEE: return !!data.coffeeCount;
      case FormStep.PRIORITIES: return data.priorities.length > 0;
      case FormStep.CONTACT: return !!data.businessName && !!data.userName && !!data.email;
      default: return true;
    }
  };

  const renderStep = () => {
    switch(step) {
      case FormStep.PEOPLE:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-center">How many people will use the machine?</h3>
            <div className="grid grid-cols-1 gap-3">
              {['1–10 people', '11–25 people', '26–50 people', '50+ people'].map(opt => (
                <button
                  key={opt}
                  onClick={() => { setData({...data, peopleCount: opt}); nextStep(); }}
                  className={`p-4 rounded-xl border-2 transition-all text-left flex justify-between items-center ${data.peopleCount === opt ? 'border-orange-cta bg-orange-cta/5 ring-1 ring-orange-cta' : 'border-grey hover:border-orange-cta/40'}`}
                >
                  <span className="font-medium">{opt}</span>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${data.peopleCount === opt ? 'border-orange-cta bg-orange-cta' : 'border-grey'}`}>
                    {data.peopleCount === opt && <div className="w-2 h-2 bg-white rounded-full" />}
                  </div>
                </button>
              ))}
            </div>
          </div>
        );
      case FormStep.COFFEE:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-center">How many coffees per day (roughly)?</h3>
            <div className="grid grid-cols-1 gap-3">
              {['Under 20', '20–50', '50–100', '100+'].map(opt => (
                <button
                  key={opt}
                  onClick={() => { setData({...data, coffeeCount: opt}); nextStep(); }}
                  className={`p-4 rounded-xl border-2 transition-all text-left flex justify-between items-center ${data.coffeeCount === opt ? 'border-orange-cta bg-orange-cta/5 ring-1 ring-orange-cta' : 'border-grey hover:border-orange-cta/40'}`}
                >
                  <span className="font-medium">{opt}</span>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${data.coffeeCount === opt ? 'border-orange-cta bg-orange-cta' : 'border-grey'}`}>
                    {data.coffeeCount === opt && <div className="w-2 h-2 bg-white rounded-full" />}
                  </div>
                </button>
              ))}
            </div>
            <button onClick={prevStep} className="text-gray-500 text-sm flex items-center hover:text-gray-700 mx-auto">
              <ChevronLeft className="w-4 h-4 mr-1" /> Go back
            </button>
          </div>
        );
      case FormStep.PRIORITIES:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-center">What's most important to you?</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {['Quality of coffee', 'Low running costs', 'Easy maintenance', 'Compact size', 'Variety of drinks'].map(opt => (
                <button
                  key={opt}
                  onClick={() => togglePriority(opt)}
                  className={`p-4 rounded-xl border-2 transition-all text-left flex items-center gap-3 ${data.priorities.includes(opt) ? 'border-orange-cta bg-orange-cta/5 ring-1 ring-orange-cta' : 'border-grey hover:border-orange-cta/40'}`}
                >
                   <div className={`w-5 h-5 rounded border flex items-center justify-center flex-shrink-0 ${data.priorities.includes(opt) ? 'bg-orange-cta border-orange-cta' : 'border-grey'}`}>
                    {data.priorities.includes(opt) && <CheckCircle2 className="w-4 h-4 text-white" />}
                  </div>
                  <span className="font-medium text-sm">{opt}</span>
                </button>
              ))}
            </div>
            <div className="flex flex-col space-y-4 pt-4">
              <button
                disabled={!isStepValid()}
                onClick={nextStep}
                className="w-full bg-orange-cta hover:bg-[#d8810a] text-white py-4 rounded-full font-bold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Next <ArrowRight className="inline ml-2 w-5 h-5" />
              </button>
              <button onClick={prevStep} className="text-gray-500 text-sm flex items-center hover:text-gray-700 mx-auto">
                <ChevronLeft className="w-4 h-4 mr-1" /> Go back
              </button>
            </div>
          </div>
        );
      case FormStep.CONTACT:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-center">Where should we send your quote?</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase ml-1">Business Name*</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Acme Corp" 
                    className="w-full p-4 rounded-xl border border-grey focus:ring-2 focus:ring-orange-cta outline-none transition-all"
                    value={data.businessName}
                    onChange={e => setData({...data, businessName: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase ml-1">Your Name*</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Jane Doe" 
                    className="w-full p-4 rounded-xl border border-grey focus:ring-2 focus:ring-orange-cta outline-none transition-all"
                    value={data.userName}
                    onChange={e => setData({...data, userName: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase ml-1">Email Address*</label>
                <input 
                  type="email" 
                  placeholder="jane@company.com" 
                  className="w-full p-4 rounded-xl border border-grey focus:ring-2 focus:ring-orange-cta outline-none transition-all"
                  value={data.email}
                  onChange={e => setData({...data, email: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase ml-1">Phone Number (Optional)</label>
                <input 
                  type="tel" 
                  placeholder="07xxx xxxxxx" 
                  className="w-full p-4 rounded-xl border border-grey focus:ring-2 focus:ring-orange-cta outline-none transition-all"
                  value={data.phone}
                  onChange={e => setData({...data, phone: e.target.value})}
                />
              </div>
              <div className="flex items-start gap-3 py-2">
                <input type="checkbox" className="mt-1 w-5 h-5 accent-orange-cta" required />
                <span className="text-sm text-gray-600">I agree to Coffee King's <a href="#" className="underline">privacy policy</a></span>
              </div>
            </div>
            <div className="flex flex-col space-y-4">
              {submitError && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm">
                  {submitError}
                </div>
              )}
              <button
                disabled={!isStepValid() || isSubmitting}
                onClick={handleSubmit}
                className="w-full bg-orange-cta hover:bg-[#d8810a] text-white py-4 rounded-full font-bold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isSubmitting ? 'Submitting...' : 'Get My Free Quote'} {!isSubmitting && <ChevronRight className="inline ml-1 w-5 h-5" />}
              </button>
              <button onClick={prevStep} className="text-gray-500 text-sm flex items-center hover:text-gray-700 mx-auto">
                <ChevronLeft className="w-4 h-4 mr-1" /> Go back
              </button>
            </div>
          </div>
        );
      case FormStep.SUCCESS:
        return (
          <div className="text-center py-8 space-y-6 animate-bounce-in">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            </div>
            <h3 className="text-3xl font-bold">Thanks! Your personalised quote is on its way.</h3>
            <p className="text-gray-600 text-lg">We'll be in touch within 24 hours (usually much sooner).</p>
            <div className="bg-white p-6 rounded-2xl shadow-inner border border-grey text-left space-y-4">
              <p className="font-bold text-primary-brown">In the meantime, here's what to expect:</p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" /> <span className="text-sm">A tailored recommendation based on your answers</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" /> <span className="text-sm">Clear pricing with no hidden costs</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" /> <span className="text-sm">No pressure — just honest advice</span></li>
              </ul>
            </div>
            <button 
              onClick={() => window.location.reload()}
              className="text-orange-cta font-bold hover:underline"
            >
              Back to Homepage
            </button>
          </div>
        );
      default: return null;
    }
  };

  return (
    <section className="bg-cream py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <span className="bg-orange-cta text-white px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4 inline-block">
            TAKES 30 SECONDS
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">Get Your Personalised Quote</h2>
          <p className="text-gray-600 mt-4 max-w-xl mx-auto">
            Answer 4 quick questions and we'll recommend the perfect setup for your workplace.
          </p>
        </div>

        <div className="bg-white rounded-[2rem] shadow-2xl p-6 md:p-12 relative overflow-hidden">
          {step !== FormStep.SUCCESS && (
            <div className="flex gap-2 mb-8">
              {[1, 2, 3, 4].map(s => (
                <div 
                  key={s} 
                  className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${step >= s ? 'bg-orange-cta' : 'bg-gray-200'}`} 
                />
              ))}
            </div>
          )}
          
          <div className="min-h-[400px] flex flex-col justify-center">
            {renderStep()}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Questionnaire;
