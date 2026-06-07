import { Home, Briefcase, Rocket, User, ArrowRight, CheckCircle2 } from 'lucide-react';
import { loanCategories } from '../data/fintechData';

interface LoanCategoriesProps {
  onCheckEligibilityForType: (loanType: string) => void;
}

export default function LoanCategories({ onCheckEligibilityForType }: LoanCategoriesProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'home':
        return <Home className="w-6 h-6 text-trust-green" />;
      case 'briefcase':
        return <Briefcase className="w-6 h-6 text-trust-green" />;
      case 'rocket':
        return <Rocket className="w-6 h-6 text-trust-green" />;
      case 'user':
        return <User className="w-6 h-6 text-trust-green" />;
      default:
        return <Home className="w-6 h-6 text-trust-green" />;
    }
  };

  return (
    <section id="loan-services" className="py-24 bg-white relative">
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-slate-50 to-white pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-trust-green mb-2">
            TAILORED SOLUTIONS
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Our Premium Loan Advisory Services
          </h2>
          <p className="text-base sm:text-lg text-slate-500 mt-3">
            Whether buying property in Bhavnagar, scaling your retail shop, or requiring personal cash advisory, we secure ideal match profiles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {loanCategories.map((loan) => (
            <div
              key={loan.id}
              id={`loan-card-${loan.id}`}
              className="bg-slate-50 border border-slate-100/90 rounded-3xl p-6 sm:p-8 hover:bg-white hover:border-trust-green/30 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-300 flex flex-col justify-between group relative"
            >
              {loan.badge && (
                <span className="absolute -top-3 left-6 sm:left-8 bg-zinc-100 text-zinc-800 text-[10px] font-bold py-1 px-3.5 rounded-full uppercase tracking-wider border border-zinc-200">
                  {loan.badge}
                </span>
              )}

              <div>
                {/* Header card info */}
                <div className="flex items-center space-x-4 mb-6">
                  <div className="bg-white group-hover:bg-trust-green-light w-12 h-12 rounded-2xl flex items-center justify-center shadow-md shadow-slate-200/50 transition-colors">
                    {getIcon(loan.iconName)}
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 group-hover:text-brand-blue transition-colors">
                      {loan.title}
                    </h3>
                    <div className="flex space-x-3 mt-1 text-xs font-semibold text-slate-500">
                      <span>Advice From <strong className="text-trust-green font-bold">{loan.avgInterest} p.a.</strong></span>
                      <span className="text-slate-300 font-normal">|</span>
                      <span>Tenure up to <strong>{loan.maxTenure}</strong></span>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {loan.description}
                </p>

                {/* Key Highlights */}
                <div className="space-y-2.5 mb-8">
                  {loan.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-trust-green mt-0.5 flex-shrink-0" />
                      <span className="text-xs sm:text-sm text-slate-700 font-medium">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action row */}
              <div className="pt-4 border-t border-slate-200/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="text-xs text-slate-400">
                  ⚡ Fully confidential assistance
                </div>
                
                <button
                  id={`btn-categories-${loan.id}`}
                  onClick={() => onCheckEligibilityForType(loan.title)}
                  className="bg-brand-blue hover:bg-brand-blue-light text-white group-hover:bg-trust-green group-hover:hover:bg-trust-green-hover font-bold text-xs py-3 px-6 rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>Check Eligibility</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
