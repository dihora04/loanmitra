import { useState } from 'react';
import { X, Check, ArrowRight, ArrowLeft, Heart, Sparkles, Phone, Lock, HelpCircle } from 'lucide-react';
import { Lead } from '../types';

interface EligibilityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitLead: (lead: Omit<Lead, 'id' | 'status' | 'timestamp'>) => void;
  initialLoanType?: string;
}

export default function EligibilityModal({ isOpen, onClose, onSubmitLead, initialLoanType = 'Home Loan Assistance' }: EligibilityModalProps) {
  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [loanType, setLoanType] = useState(initialLoanType);
  const [employmentType, setEmploymentType] = useState<'Salaried' | 'Business Owner' | 'Self Employed' | 'Not Working'>('Salaried');
  const [monthlyIncome, setMonthlyIncome] = useState('');
  const [loanAmount, setLoanAmount] = useState('');
  const [city, setCity] = useState('Bhavnagar');
  const [cibilScore, setCibilScore] = useState('750');
  const [calculating, setCalculating] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  // Validation states
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = 'Full Name is required';
    if (!mobile.trim() || !/^[6-9]\d{9}$/.test(mobile)) {
      errs.mobile = 'Enter a valid 10-digit mobile number';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    if (!monthlyIncome || isNaN(Number(monthlyIncome)) || Number(monthlyIncome) <= 0) {
      errs.monthlyIncome = 'Enter a valid monthly income';
    }
    if (!loanAmount || isNaN(Number(loanAmount)) || Number(loanAmount) <= 0) {
      errs.loanAmount = 'Enter a valid loan amount';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (validateStep1()) setStep(2);
    } else if (step === 2) {
      if (validateStep2()) {
        handleCalculate();
      }
    }
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleCalculate = () => {
    setCalculating(true);
    setStep(3); // Go to calculation screen

    // Standard high-conversion fintech simulation
    setTimeout(() => {
      // Calculate eligibility based on income and loan amount requested
      const income = Number(monthlyIncome);
      const requested = Number(loanAmount);
      
      // Eligibility rule of thumb: 60 times monthly income
      const maxEligible = income * 60;
      const approvedAmount = Math.min(requested, maxEligible);
      
      // Formatted value inside Indian format
      const formattedApproved = approvedAmount.toLocaleString('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
      });

      setResult(formattedApproved);
      setCalculating(false);

      // Submit lead back up
      onSubmitLead({
        fullName,
        mobile,
        loanType,
        employmentType,
        monthlyIncome,
        loanAmount,
        city,
        cibilScore,
        notes: `Wizard submission. Eligible up to ₹${(maxEligible / 100000).toFixed(2)} Lakhs (Requested ₹${(requested / 100000).toFixed(2)} L). CIBIL estimate: ${cibilScore}`
      });

      // Fire simulation events
      if (window.hasOwnProperty('fbq')) {
        // @ts-ignore
        window.fbq('track', 'Lead', { content_name: loanType, value: approvedAmount, currency: 'INR' });
      }
      if (window.hasOwnProperty('gtag')) {
        // @ts-ignore
        window.gtag('event', 'generate_lead', { value: approvedAmount, currency: 'INR' });
      }

    }, 2000);
  };

  const handleReset = () => {
    setStep(1);
    setFullName('');
    setMobile('');
    setMonthlyIncome('');
    setLoanAmount('');
    setResult(null);
    onClose();
  };

  return (
    <div id="eligibility-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-brand-blue/80 backdrop-blur-sm cursor-pointer" onClick={onClose}></div>

      {/* Modal Card */}
      <div className="bg-white rounded-3xl w-full max-w-lg relative z-10 shadow-2xl overflow-hidden border border-slate-100 flex flex-col max-h-[90vh]">
        
        {/* Banner with lock security */}
        <div className="bg-brand-blue text-white p-5 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center space-x-2.5">
            <div className="bg-trust-green/20 p-2 rounded-xl">
              <Lock className="w-5 h-5 text-trust-green" />
            </div>
            <div>
              <h3 className="font-display font-extrabold text-base tracking-tight leading-none">
                લોન યોગ્યતા તપાસ કેન્દ્ર (Eligibility Wizard)
              </h3>
              <p className="text-[10px] text-slate-300 mt-1">
                ૨૫૬-બીટ સુરક્ષિત જોડાણ • ભાવનગર કૉન્સલ્ટિંગ ડેસ્ક
              </p>
            </div>
          </div>
          <button
            id="btn-close-modal"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close modal dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress header bar (Steps 1 & 2) */}
        {step < 3 && (
          <div className="bg-slate-50 border-b border-slate-100 px-6 py-3 flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>પગલું {step} / 2 (Step {step})</span>
            <div className="flex space-x-1">
              <div className={`h-1.5 w-12 rounded-full ${step >= 1 ? 'bg-trust-green' : 'bg-slate-200'}`} />
              <div className={`h-1.5 w-12 rounded-full ${step >= 2 ? 'bg-trust-green' : 'bg-slate-200'}`} />
            </div>
          </div>
        )}

        {/* Modal Scroll Content */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-grow">
          {step === 1 && (
            <div className="space-y-5">
              <div className="text-center sm:text-left">
                <h4 className="font-display font-extrabold text-lg sm:text-xl text-slate-900">
                  લોન યોગ્યતા ચેક કરવાનું શરૂ કરો
                </h4>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  અમારી ભાવનગરની ટીમ ૧૦થી વધુ સરકારી અને ખાનગી બેંકો સાથે વ્યાજ દર સરખાવશે.
                </p>
              </div>

              {/* Interactive Auto-Fill Demo bar */}
              <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100/90 space-y-1.5 select-none">
                <span className="block text-[10px] text-emerald-800 font-extrabold uppercase tracking-wide">
                  ✨ ૧-ક્લિક ઓટોફિલ કરો (Demo Auto-Fill details)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setFullName('રાજેશકુમાર ત્રિવેદી');
                      setMobile('9825012345');
                      setLoanType('Home Loan Assistance');
                    }}
                    className="bg-white hover:bg-emerald-100 text-teal-800 text-[10px] font-bold py-1 px-2 rounded-lg border border-emerald-200 cursor-pointer transition-all active:scale-95"
                  >
                    🏠 રાજેશભાઈ (હોમ લોન)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFullName('અમિતભાઈ કાનજીભાઈ પટેલ');
                      setMobile('9426098765');
                      setLoanType('Business Loan/MSME Assistance');
                    }}
                    className="bg-white hover:bg-emerald-100 text-purple-800 text-[10px] font-bold py-1 px-2 rounded-lg border border-emerald-200 cursor-pointer transition-all active:scale-95"
                  >
                    💼 અમિતભાઈ (બિઝનેસ લોન)
                  </button>
                </div>
              </div>

              {/* Loan Type */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">તમને કઈ લોનમાં રસ છે? (Category)</label>
                <select
                  id="modal-select-loan-type"
                  value={loanType}
                  onChange={(e) => setLoanType(e.target.value)}
                  className="w-full bg-slate-50/80 border border-slate-200 focus:border-trust-green/60 text-slate-800 text-sm py-3 px-4 rounded-xl focus:outline-none"
                >
                  <option value="Home Loan Assistance">હોમ લોન સહાય (Home Loan)</option>
                  <option value="Business Loan/MSME Assistance">બિઝનેસ લોન સહાય (Business Loan)</option>
                  <option value="Mudra Micro-Enterprise Advice">મુદ્રા સ્ટાર્ટઅપ લોન સહાય (Mudra Loan)</option>
                  <option value="Personal Needs Guidance">પર્સનલ લોન સલાહ (Personal Loan)</option>
                </select>
              </div>

              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">તમારું આખું નામ (પાન કાર્ડ મુજબ - Full Name)</label>
                <input
                  id="modal-input-fullname"
                  type="text"
                  placeholder="દા.ત., રાજેશકુમાર ત્રિવેદી"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors({ ...errors, fullName: '' });
                  }}
                  className={`w-full bg-slate-50/80 border text-slate-800 text-sm py-3 px-4 rounded-xl focus:outline-none focus:ring-1 ${
                    errors.fullName ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:border-trust-green/65 focus:ring-trust-green'
                  }`}
                />
                {errors.fullName && <p className="text-rose-600 text-[10px] font-bold">{errors.fullName}</p>}
              </div>

              {/* Mobile Phone Number */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">મોબાિલ નંબર (Mobile Number - WhatsApp વાળો ખાસ)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400 font-bold">
                    +91
                  </span>
                  <input
                    id="modal-input-mobile"
                    type="tel"
                    maxLength={10}
                    placeholder="98250 12345"
                    value={mobile}
                    onChange={(e) => {
                      setMobile(e.target.value.replace(/\D/g, ''));
                      if (errors.mobile) setErrors({ ...errors, mobile: '' });
                    }}
                    className={`w-full bg-slate-50/80 border border-slate-200 text-slate-800 text-sm py-3 pl-14 pr-4 rounded-xl focus:outline-none focus:ring-1 ${
                      errors.mobile ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:border-trust-green/65 focus:ring-trust-green'
                    }`}
                  />
                </div>
                {errors.mobile && <p className="text-rose-600 text-[10px] font-bold">{errors.mobile}</p>}
              </div>

              {/* Location Badge */}
              <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-100 flex items-center justify-between">
                <p className="text-[11px] text-slate-500">
                  📌 અગાઉથી લિંક કરેલ સ્થાન: <strong>ભાવનગર પ્રોવિઝન, ગુજરાત</strong>
                </p>
                <span className="text-[9px] bg-trust-green-light text-trust-green font-bold py-0.5 px-2 rounded border border-trust-green/10">
                  લોકલ સપોર્ટ
                </span>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div className="text-center sm:text-left">
                <h4 className="font-display font-extrabold text-lg sm:text-xl text-slate-900">
                  આવક અને પ્રોફાઇલ વિગતો
                </h4>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  સાચી વિગતો દર્શાવવાથી બેંક ઓફર ઝડપથી મેળવવામાં સરળતા રહેશે.
                </p>
              </div>

              {/* Employment */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">તમારી આવકનું સાધન શું છે? (Employment)</label>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { id: 'Salaried' as const, label: 'પગારદાર (Salaried)' },
                    { id: 'Business Owner' as const, label: 'વેપાર માલિક (Business)' },
                    { id: 'Self Employed' as const, label: 'સ્વ-રોજગાર (Self-Emp)' },
                    { id: 'Not Working' as const, label: 'ગૃહિણી/અન્ય (Other)' }
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      id={`modal-employment-${item.id.toLowerCase().replace(' ', '-')}`}
                      onClick={() => setEmploymentType(item.id)}
                      className={`text-xs py-3 px-3 rounded-xl border font-semibold transition-all ${
                        employmentType === item.id
                          ? 'bg-trust-green-light border-trust-green text-trust-green'
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Monthly Income */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">માસિક ચોખ્ખી આવક (Monthly Income ₹)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-500 font-bold">₹</span>
                  <input
                    id="modal-input-income"
                    type="number"
                    placeholder="દા.ત. 45000"
                    value={monthlyIncome}
                    onChange={(e) => {
                      setMonthlyIncome(e.target.value);
                      if (errors.monthlyIncome) setErrors({ ...errors, monthlyIncome: '' });
                    }}
                    className={`w-full bg-slate-50/80 border text-slate-800 text-sm py-3 pl-8 pr-4 rounded-xl focus:outline-none focus:ring-1 ${
                      errors.monthlyIncome ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:border-trust-green/65 focus:ring-trust-green'
                    }`}
                  />
                </div>
                {errors.monthlyIncome && <p className="text-rose-600 text-[10px] font-bold">{errors.monthlyIncome}</p>}
              </div>

              {/* Loan Amount Requested */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">અપેક્ષિત લોન રકમ (Requested Amount ₹)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-500 font-bold">₹</span>
                  <input
                    id="modal-input-loan-amount"
                    type="number"
                    placeholder="દા.ત. 1500000"
                    value={loanAmount}
                    onChange={(e) => {
                      setLoanAmount(e.target.value);
                      if (errors.loanAmount) setErrors({ ...errors, loanAmount: '' });
                    }}
                    className={`w-full bg-slate-50/80 border text-slate-800 text-sm py-3 pl-8 pr-4 rounded-xl focus:outline-none focus:ring-1 ${
                      errors.loanAmount ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:border-trust-green/65 focus:ring-trust-green'
                    }`}
                  />
                </div>
                {errors.loanAmount && <p className="text-rose-600 text-[10px] font-bold">{errors.loanAmount}</p>}
              </div>

              {/* Estimated Cibil score estimate slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                  <label>અંદાજીત સિબિલ સ્કોર (CIBIL Score)</label>
                  <span className="text-trust-green font-black">{cibilScore}</span>
                </div>
                <input
                  id="modal-input-cibil"
                  type="range"
                  min="300"
                  max="900"
                  step="10"
                  value={cibilScore}
                  onChange={(e) => setCibilScore(e.target.value)}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-trust-green"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-bold lowercase">
                  <span>નબળો સ્કોર (&lt; 600)</span>
                  <span>ઉત્તમ રેકોર્ડ (750+)</span>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col items-center justify-center py-6 text-center">
              {calculating ? (
                <div className="space-y-6">
                  {/* Glowing spinner */}
                  <div className="relative flex justify-center items-center">
                    <span className="animate-ping absolute inline-flex h-14 w-14 rounded-full bg-trust-green/20 opacity-75"></span>
                    <div className="w-16 h-16 rounded-full border-4 border-slate-100 border-t-trust-green animate-spin flex items-center justify-center relative"></div>
                  </div>
                  <div>
                    <h4 className="font-display font-extrabold text-base text-slate-800">
                      બેંક ધારાધોરણો સાથે મેચ ચાલુ છે...
                    </h4>
                    <p className="text-xs text-slate-500 mt-1 max-w-[280px] mx-auto leading-relaxed">
                      એસબીઆઈ, એચડીએફસી અને કોટક બેંકના ધારાધોરણો હેઠળ ગણતરી થાય છે.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Success Icon */}
                  <div className="bg-trust-green-light w-16 h-16 rounded-full flex items-center justify-center text-trust-green mx-auto shadow-md">
                    <Sparkles className="w-8 h-8 animate-bounce text-trust-green" />
                  </div>

                  <div>
                    <p className="text-xs text-trust-green font-extrabold uppercase tracking-widest">
                      ખૂબ ખૂબ અભિનંદન, {fullName}!
                    </p>
                    <h4 className="font-display font-extrabold text-2xl text-slate-900 mt-1">
                      પ્રી-એપ્રુવ્ડ યોગ્યતા મેચ!
                    </h4>
                    <div className="bg-slate-100 border border-slate-200 rounded-2xl py-4 px-6 my-4 select-none">
                      <p className="text-[10px] text-slate-500 font-semibold tracking-wider uppercase">
                        અંદાજીત મહત્તમ લોન લિમિટ (Max Estimate)
                      </p>
                      <h2 className="text-3xl text-brand-blue font-black tracking-tight mt-1">
                        {result}
                      </h2>
                      <p className="text-[10px] text-trust-green font-bold mt-1.5 flex items-center justify-center">
                        ✅ મફત સલાહ અને કાગળિયા માર્ગદર્શન
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
                      ખૂબ સરસ! તમારો પ્રિ-એપ્રુવ્ડ સ્કોર સારો છે. અમારા ભાવનગર ક્રેડિટ કાઉન્સેલર તમારા માટે લોન ઓફર્સના ફોર્મ્સ રેડી કરીને આગામી ટૂંક સમયમાં ફોન/વોટ્સએપ પર સપોર્ટ મોકલાવશે.
                    </p>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-md mx-auto">
                    <button
                      id="btn-modal-summary-whatsapp"
                      onClick={() => {
                        const phone = '919876543210';
                        const textMsg = `નમસ્તે LoanMitra! 👋\nમેં હમણાં જ વેબસાઇટ પર મારી લોન યોગ્યતા ચેક કરી છે:\n\n📝 *મારી લોન ફાઇલ વિગતો:*\n• નામ: ${fullName}\n• ફોન: +91 ${mobile}\n• લોન પ્રકાર: ${loanType}\n• અંદાજીત રકમ: ₹${Number(loanAmount).toLocaleString('en-IN')}\n• માસિક આવક: ₹${Number(monthlyIncome).toLocaleString('en-IN')}/મહિનો\n• વ્યવસાય: ${employmentType}\n• CIBIL અંદાજ: ${cibilScore}\n• સિટી: ${city}\n• પરિણામ: ${result}\n\nકૃપા કરીને મારો સંપર્ક કરો અને લોન ફાઇલ આગળ ધપાવો!`;
                        const encoded = encodeURIComponent(textMsg);
                        window.open(`https://wa.me/${phone}?text=${encoded}`, '_blank', 'noopener,noreferrer');
                      }}
                      className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20ba56] text-white font-extrabold text-xs sm:text-sm py-3.5 px-6 rounded-xl shadow-lg shadow-[#25D366]/20 transition-all cursor-pointer flex items-center justify-center space-x-2"
                    >
                      <span>⚡ શેર કરો વિગતો વોટ્સએપ પર (Share)</span>
                    </button>
                    <button
                      id="btn-modal-summary-close"
                      onClick={handleReset}
                      className="w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm py-3.5 px-6 rounded-xl transition-all cursor-pointer"
                    >
                      બંધ કરો (Close)
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sticky footer for actions */}
        {step < 3 && (
          <div className="bg-slate-50 border-t border-slate-100 p-5 flex items-center justify-between font-bold text-xs">
            {step > 1 ? (
              <button
                id="btn-modal-prev"
                onClick={handlePrevStep}
                className="flex items-center space-x-1 text-slate-600 hover:text-slate-800 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>પાછા જાઓ (Back)</span>
              </button>
            ) : (
              <span className="text-[10px] text-slate-400 uppercase tracking-wider flex items-center">
                🛡️ સ્થાનિક કસ્ટમર ડેસ્ક
              </span>
            )}

            <button
              id="btn-modal-next"
              onClick={handleNextStep}
              className="bg-trust-green hover:bg-trust-green-hover text-white py-3 px-6 rounded-xl hover:shadow-lg transition-all flex items-center space-x-1.5 justify-center cursor-pointer"
            >
              <span>{step === 2 ? 'યોગ્યતા ગણતરી (Calculate)' : 'આગળ વધો (Next)' }</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
