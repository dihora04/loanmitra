import { useState } from 'react';
import { HelpCircle, Plus, Minus, ArrowRight } from 'lucide-react';
import { faqItems } from '../data/fintechData';

export default function FaqSection({ onCheckEligibility }: { onCheckEligibility: () => void }) {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq-section" className="py-24 bg-white relative">
      <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-slate-50 to-white pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-trust-green mb-2">
            HAVE QUESTIONS?
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-slate-500 mt-3 max-w-2xl mx-auto">
            Clear, honest answers about our loan advisory services in Bhavnagar. No dynamic rates trickery, no banking hidden small print.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="space-y-4">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                id={`faq-accordion-item-${item.id}`}
                className={`border border-slate-200/80 rounded-2xl transition-all duration-300 ${
                  isOpen 
                    ? 'bg-slate-50/80 shadow-md shadow-slate-100 border-trust-green/20' 
                    : 'bg-white hover:border-slate-300'
                }`}
              >
                {/* Accordion Trigger Button */}
                <button
                  id={`btn-faq-trigger-${item.id}`}
                  onClick={() => toggleFaq(item.id)}
                  className="flex items-center justify-between w-full px-5 py-5 sm:px-6 text-left focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start space-x-3 sm:space-x-4">
                    <HelpCircle className={`w-5 h-5 mt-0.5 flex-shrink-0 transition-colors ${
                      isOpen ? 'text-trust-green' : 'text-slate-400'
                    }`} />
                    <span className="font-display font-bold text-sm sm:text-base text-slate-800 tracking-tight pr-4">
                      {item.question}
                    </span>
                  </div>

                  <span className={`p-1.5 rounded-lg transition-colors flex-shrink-0 ${
                    isOpen ? 'bg-trust-green/10 text-trust-green' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {isOpen ? <Minus className="w-4 h-4 stroke-[2.5]" /> : <Plus className="w-4 h-4 stroke-[2.5]" />}
                  </span>
                </button>

                {/* Accordion content wrapper */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? 'max-h-[300px] border-t border-slate-200/50 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-5 py-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA help card */}
        <div className="bg-brand-blue rounded-3xl p-6 sm:p-8 mt-12 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 relative overflow-hidden shadow-xl shadow-brand-blue/10">
          {/* subtle decorative background */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-trust-green/10 rounded-full blur-2xl pointer-events-none"></div>

          <div className="relative z-10">
            <h4 className="font-display font-extrabold text-lg sm:text-xl">
              Still have loan eligibility queries?
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Connect directly with our advisors for free over call or WhatsApp.
            </p>
          </div>

          <button
            id="btn-faq-cta-expert"
            onClick={onCheckEligibility}
            className="bg-trust-green hover:bg-trust-green-hover text-white text-xs font-bold py-3 px-6 rounded-xl transition-all shadow-md flex items-center justify-center space-x-1.5 self-start sm:self-auto cursor-pointer flex-shrink-0"
          >
            <span>Ask Our Experts</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
}
