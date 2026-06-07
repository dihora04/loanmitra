import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, MessageSquare } from 'lucide-react';
import { staticTestimonials } from '../data/fintechData';

// Dynamic avatar asset generated earlier
const CONSULTANT_AVATAR = "/src/assets/images/finance_expert_avatar_1780815789246.png";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? staticTestimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === staticTestimonials.length - 1 ? 0 : prev + 1));
  };

  // Auto scroll testimonials every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [activeIndex]);

  return (
    <section id="testimonials-section" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Title & Human Support Badge */}
          <div className="lg:col-span-4 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-trust-green mb-2">
              CLIENT TESTIMONIALS
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
              Trusted by Hundreds of Families In Bhavnagar
            </h2>
            <p className="text-sm sm:text-base text-slate-500 mt-4 leading-relaxed">
              Read how local business owners, diamond merchants, first-time home buyers, and salaried employees found their ideal banking match with our support.
            </p>

            {/* Local Advisor Trust Card */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 mt-8 shadow-sm flex items-center space-x-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-trust-green flex-shrink-0 relative">
                <img
                  src={CONSULTANT_AVATAR}
                  alt="Fintech Advisory Head of Bhavnagar"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-0 right-1 bg-trust-green block w-3 h-3 rounded-full border-2 border-white animate-pulse"></span>
              </div>
              <div>
                <p className="text-xs text-trust-green font-extrabold uppercase tracking-wide">
                  YOUR Bhavnagar EXPERT
                </p>
                <h4 className="font-display font-bold text-sm text-brand-blue">
                  Sheetalben Mehta
                </h4>
                <p className="text-[11px] text-slate-500">
                  Lead Consultant • Gujarati & Hindi Support
                </p>
                <a 
                  href="tel:+919876543210" 
                  className="text-xs text-trust-green font-semibold hover:underline mt-1 block"
                >
                  Ask Sheetal a Question →
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Testimonial Box */}
          <div className="lg:col-span-8">
            <div className="relative bg-white border border-slate-100/90 rounded-3xl p-6 sm:p-10 shadow-xl shadow-slate-900/5 overflow-hidden min-h-[300px] flex flex-col justify-between">
              
              {/* Star Rating & Card Icon */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <div className="text-slate-100 group-hover:text-slate-200">
                  <MessageSquare className="w-12 h-12 stroke-[1.5] text-slate-100" />
                </div>
              </div>

              {/* Slider Body */}
              <div className="transition-all duration-500 ease-in-out">
                {staticTestimonials.map((test, index) => {
                  if (index !== activeIndex) return null;
                  return (
                    <div key={test.id} id={`testimonial-slide-${test.id}`} className="space-y-6">
                      <p className="text-base sm:text-lg text-slate-700 italic font-medium leading-relaxed">
                        "{test.review}"
                      </p>

                      <div className="flex items-center justify-between flex-wrap gap-4 pt-6 border-t border-slate-100/90">
                        <div className="flex items-center space-x-3.5">
                          {/* Profile picture */}
                          <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-200 flex-shrink-0">
                            <img
                              src={test.avatarUrl}
                              alt={test.name}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div>
                            <h4 className="font-display font-extrabold text-sm sm:text-base text-brand-blue">
                              {test.name}
                            </h4>
                            <p className="text-xs text-slate-500 font-medium">
                              {test.profession} • <span className="text-slate-400">{test.location}</span>
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col items-end text-right">
                          <span className="bg-trust-green-light text-trust-green text-[10px] font-bold py-1 px-3 rounded-full border border-trust-green/20">
                            {test.loanType}
                          </span>
                          <span className="text-[10px] text-slate-400 mt-1 font-semibold italic uppercase tracking-wider">
                            {test.tag}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Slider Controls */}
              <div className="flex items-center justify-between mt-8 pt-4 border-t border-slate-50">
                <div className="flex items-center space-x-1.5">
                  {staticTestimonials.map((_, i) => (
                    <button
                      key={i}
                      id={`testimonial-dot-${i}`}
                      onClick={() => setActiveIndex(i)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === activeIndex ? 'w-6 bg-trust-green' : 'w-2 bg-slate-300 hover:bg-slate-400'
                      }`}
                      aria-label={`Go to slide ${i+1}`}
                    />
                  ))}
                </div>

                <div className="flex space-x-2">
                  <button
                    id="btn-testimonial-prev"
                    onClick={handlePrev}
                    className="p-2.5 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-colors cursor-pointer"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    id="btn-testimonial-next"
                    onClick={handleNext}
                    className="p-2.5 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-colors cursor-pointer"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
