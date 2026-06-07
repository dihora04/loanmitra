import { partnerBanks } from '../data/fintechData';

export default function BankLogos() {
  const getLogoStyle = (code: string) => {
    switch (code) {
      case 'SBI': return { bg: 'bg-indigo-50 border-indigo-200 text-sky-600', textColors: ['text-sky-600 font-extrabold', 'text-sky-500 font-bold'] };
      case 'HDFC': return { bg: 'bg-red-50 border-red-200 text-blue-900', textColors: ['text-blue-900 font-black', 'text-red-600 font-medium'] };
      case 'ICICI': return { bg: 'bg-amber-50 border-amber-200 text-amber-800', textColors: ['text-amber-800 font-extrabold', 'text-orange-500 font-medium'] };
      case 'BOB': return { bg: 'bg-orange-50 border-orange-200 text-orange-600', textColors: ['text-orange-600 font-black', 'text-slate-700 font-semibold'] };
      case 'AXIS': return { bg: 'bg-rose-50 border-rose-200 text-rose-800', textColors: ['text-rose-800 font-black', 'text-slate-600 font-normal'] };
      case 'BAJAJ': return { bg: 'bg-blue-50 border-blue-200 text-blue-700', textColors: ['text-blue-700 font-black', 'text-blue-500 font-bold'] };
      case 'KOTAK': return { bg: 'bg-red-50 border-red-200 text-red-700', textColors: ['text-slate-900 font-bold', 'text-red-600 font-black'] };
      case 'TATACAP': return { bg: 'bg-teal-50 border-teal-200 text-teal-800', textColors: ['text-teal-800 font-extrabold', 'text-teal-600 font-semibold'] };
      default: return { bg: 'bg-slate-100 border-slate-200 text-slate-800', textColors: ['text-slate-800', 'text-slate-600'] };
    }
  };

  return (
    <section id="bank-logo-section" className="py-16 bg-slate-50 border-y border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-trust-green mb-2">
            INTEGRATE & VERIFY
          </p>
          <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
            Trusted Banking & Finance Network
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-2xl mx-auto">
            We directly represent and coordinate your application with leading financial houses to fetch competitive offers.
          </p>
        </div>

        {/* Carousel / Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 items-center justify-center">
          {partnerBanks.map((bank) => {
            const style = getLogoStyle(bank.code);
            return (
              <div
                key={bank.code}
                id={`bank-logo-${bank.code.toLowerCase()}`}
                className="group relative flex flex-col items-center justify-center bg-white border border-slate-200/80 rounded-2xl p-4 h-24 hover:border-trust-green/45 hover:shadow-md transition-all duration-300 cursor-pointer overflow-hidden"
              >
                {/* Grayscale container */}
                <div className="flex flex-col items-center justify-center transition-all duration-300 filter grayscale group-hover:grayscale-0">
                  {/* Decorative Circular Logo Icon */}
                  <div className={`w-8 h-8 rounded-full mb-1 flex items-center justify-center text-[10px] font-bold border ${style.bg}`}>
                    {bank.code.slice(0, 3)}
                  </div>
                  
                  {/* Bank Label Text */}
                  <span className="text-[11px] font-display font-bold text-slate-700 group-hover:text-brand-blue tracking-tight transition-colors text-center line-clamp-1">
                    {bank.name}
                  </span>
                </div>

                {/* Micro accent marker */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-trust-green transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center items-center space-x-3 bg-white/60 backdrop-blur border border-slate-200/60 rounded-full py-2 px-6 w-fit mx-auto shadow-sm">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-trust-green opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-trust-green"></span>
          </span>
          <p className="text-[11px] font-semibold text-slate-600">
            Comparison engine matching standard rates from <span className="text-trust-green">8.40% p.a.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
