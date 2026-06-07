import { processSteps } from '../data/fintechData';
import { ArrowRight, HelpCircle, Check } from 'lucide-react';

export default function ProcessSection() {
  return (
    <section id="process-flow" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Details */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-trust-green mb-2">
            STEP-BY-STEP ADVISORY
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            How LoanMitra Assures Your Success
          </h2>
          <p className="text-base sm:text-lg text-slate-500 mt-3">
            Say goodbye to endless branch visits. Our streamlined process gets your file compiled and matched with leading financial partners in 6 simple steps.
          </p>
        </div>

        {/* Desktop Connected Horizontal Timeline */}
        <div className="hidden lg:block relative mb-12">
          {/* Connecting Line Vector */}
          <div className="absolute top-[38px] left-[8%] right-[8%] h-[2px] bg-slate-200" aria-hidden="true">
            <div className="absolute top-0 left-0 h-full w-[80%] bg-trust-green transition-all duration-1000"></div>
          </div>

          <div className="grid grid-cols-6 gap-4 relative z-10">
            {processSteps.map((step) => {
              const isDisbursal = step.step === 6;
              return (
                <div key={step.step} id={`process-step-dt-${step.step}`} className="text-center group px-1">
                  {/* Step bubble */}
                  <div className="flex justify-center mb-5">
                    <div className={`w-18 h-18 rounded-2xl flex items-center justify-center font-display font-bold text-lg transition-all duration-300 shadow-md ${
                      isDisbursal
                        ? 'bg-trust-green text-white shadow-trust-green/20 scale-110 border-2 border-white'
                        : 'bg-brand-blue text-white group-hover:bg-trust-green group-hover:scale-105'
                    }`}>
                      {isDisbursal ? (
                        <Check className="w-6 h-6 stroke-[3]" />
                      ) : (
                        <span>0{step.step}</span>
                      )}
                    </div>
                  </div>

                  {/* Duration Badge */}
                  <div className="inline-block bg-slate-100 text-slate-600 text-[10px] font-bold py-0.5 px-2.5 rounded-full mb-3 uppercase tracking-wider">
                    {step.duration}
                  </div>

                  <h3 className="font-display font-extrabold text-sm text-slate-900 group-hover:text-trust-green transition-colors mb-1">
                    {step.title}
                  </h3>

                  <p className="text-xs text-slate-500 leading-relaxed px-2">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Sequential Vertical Timeline */}
        <div className="lg:hidden relative">
          {/* Vertical Connecting line */}
          <div className="absolute top-4 bottom-4 left-6 w-[2px] bg-slate-200" aria-hidden="true"></div>

          <div className="space-y-8 relative">
            {processSteps.map((step) => {
              const isDisbursal = step.step === 6;
              return (
                <div 
                  key={step.step} 
                  id={`process-step-mb-${step.step}`}
                  className="flex items-start space-x-4 relative group"
                >
                  {/* Mobile Bubble indicator */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-display font-bold text-sm shadow-sm flex-shrink-0 relative z-10 ${
                    isDisbursal
                      ? 'bg-trust-green text-white scale-105'
                      : 'bg-brand-blue text-white'
                  }`}>
                    {isDisbursal ? <Check className="w-4 h-4 stroke-[3]" /> : <span>0{step.step}</span>}
                  </div>

                  {/* Copy box */}
                  <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100/80 w-full">
                    <div className="flex items-center justify-between mb-1.5 flex-wrap gap-1">
                      <h3 className="font-display font-extrabold text-base text-slate-900">
                        {step.title}
                      </h3>
                      <span className="bg-white/90 text-trust-green text-[9px] font-extrabold py-0.5 px-2 rounded-full uppercase tracking-wider border border-slate-100">
                        {step.duration}
                      </span>
                    </div>
                    
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-xs text-slate-400 flex items-center justify-center space-x-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-trust-green" />
            <span>Have specific legal profile rules? Our local Bhavnagar experts will plan customized documentation steps.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
