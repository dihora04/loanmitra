import { Search, Shield, FileText, Clock, Eye, MapPin, CheckCircle } from 'lucide-react';
import { whyChooseFeatures } from '../data/fintechData';

export default function WhyChooseUs() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'search': return <Search className="w-5 h-5 text-trust-green" />;
      case 'shield': return <Shield className="w-5 h-5 text-trust-green" />;
      case 'file-text': return <FileText className="w-5 h-5 text-trust-green" />;
      case 'clock': return <Clock className="w-5 h-5 text-trust-green" />;
      case 'eye': return <Eye className="w-5 h-5 text-trust-green" />;
      case 'map-pin': return <MapPin className="w-5 h-5 text-trust-green" />;
      default: return <Shield className="w-5 h-5 text-trust-green" />;
    }
  };

  return (
    <section id="why-choose-us" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative background vectors */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-trust-green-light/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-center">
          
          {/* Left Column Text details */}
          <div className="lg:col-span-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-trust-green mb-2">
              WHY CHOOSE LOANMITRA
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
              A Complete Loan Guidance Ecosystem in Bhavnagar
            </h2>
            <p className="text-sm sm:text-base text-slate-500 mt-4 leading-relaxed">
              We bridges the massive gap between complex banks and first-time loan applicants in Gujarat. By managing paperwork and doing direct comparisons, we save your precious energy, score stability, and time.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center space-x-3 bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm shadow-slate-200/40">
                <div className="bg-trust-green/10 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-4 h-4 text-trust-green" />
                </div>
                <span className="text-xs sm:text-sm text-slate-800 font-bold">100% Free Consultation Guarantee</span>
              </div>
              
              <div className="flex items-center space-x-3 bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm shadow-slate-200/40">
                <div className="bg-trust-green/10 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-4 h-4 text-trust-green" />
                </div>
                <span className="text-xs sm:text-sm text-slate-800 font-bold">Local Presence near Kalanala, Bhavnagar</span>
              </div>
            </div>
          </div>

          {/* Right Bento Grid (Col 2 & 3) */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              {whyChooseFeatures.map((feature) => (
                <div
                  key={feature.id}
                  id={`why-feature-${feature.id}`}
                  className="bg-white border border-slate-200/60 rounded-3xl p-6 hover:shadow-xl hover:shadow-slate-200/60 transition-all duration-300 group hover:border-trust-green/30"
                >
                  <div className="bg-slate-50 group-hover:bg-trust-green-light w-11 h-11 rounded-2xl flex items-center justify-center transition-colors mb-4 shadow-sm">
                    {getIcon(feature.iconName)}
                  </div>

                  <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-brand-blue transition-colors mb-2">
                    {feature.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
