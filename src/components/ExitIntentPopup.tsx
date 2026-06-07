import React, { useState, useEffect } from 'react';
import { X, Sparkles, MessageSquare, Phone, Lock, Heart, ShieldAlert } from 'lucide-react';
import { Lead } from '../types';

interface ExitIntentPopupProps {
  onSubmitQuickLead: (lead: { fullName: string; mobile: string; loanType: string; notes?: string }) => void;
}

export default function ExitIntentPopup({ onSubmitQuickLead }: ExitIntentPopupProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [loanType, setLoanType] = useState('Home Loan Assistance');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Prevent showing in initial seconds or if already shown in this session
    const shownSession = sessionStorage.getItem('loanmitra_exit_shown');
    if (shownSession === 'true') {
      setHasShown(true);
      return;
    }

    const handleMouseLeave = (e: MouseEvent) => {
      if (hasShown) return;
      if (e.clientY < 20) { // Cursor exits top of display viewport
        setIsOpen(true);
        setHasShown(true);
        sessionStorage.setItem('loanmitra_exit_shown', 'true');
      }
    };

    // Fallback: Trigger after 45 seconds on mobile
    const timer = setTimeout(() => {
      if (!hasShown) {
        setIsOpen(true);
        setHasShown(true);
        sessionStorage.setItem('loanmitra_exit_shown', 'true');
      }
    }, 45000);

    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      clearTimeout(timer);
    };
  }, [hasShown]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim()) {
      setError('Please add your Name');
      return;
    }

    if (!mobile.trim() || !/^[6-9]\d{9}$/.test(mobile)) {
      setError('Please add a valid 10-digit Mobile number');
      return;
    }

    onSubmitQuickLead({
      fullName,
      mobile,
      loanType,
      notes: 'Captured via Exit Intent popup form.'
    });

    setSubmitted(true);
    // Auto close after success state
    setTimeout(() => {
      setIsOpen(false);
    }, 3000);
  };

  if (!isOpen) return null;

  return (
    <div id="exit-intent-wrap" className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Black backdrop overlay */}
      <div className="absolute inset-0 bg-brand-blue/85 backdrop-blur-sm cursor-pointer" onClick={() => setIsOpen(false)}></div>

      {/* Card container */}
      <div className="bg-white rounded-3xl w-full max-w-md relative z-10 shadow-2xl p-6 sm:p-8 border border-white/10 overflow-hidden text-center">
        
        {/* Subtle decorative circles */}
        <div className="absolute -top-12 -right-12 w-28 h-28 bg-trust-green-light/80 rounded-full blur-2xl pointer-events-none"></div>

        {/* Close trigger button */}
        <button
          id="btn-close-exit"
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Dismiss this offer dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-6 space-y-4">
            <div className="bg-trust-green/10 w-16 h-16 rounded-full flex items-center justify-center text-trust-green mx-auto">
              <MessageSquare className="w-8 h-8 fill-trust-green text-transparent" />
            </div>
            <h4 className="font-display font-extrabold text-xl text-slate-900">
              WhatsApp Request Lodged!
            </h4>
            <p className="text-xs sm:text-sm text-slate-500 max-w-xs mx-auto">
              Thank you {fullName}! We are safely assembling the core banking package to text you within 15 Minutes. Speak soon in Gujarati!
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <span className="inline-flex items-center space-x-1 bg-trust-green-light text-trust-green text-[10px] font-bold tracking-widest uppercase py-1 px-3 rounded-full">
                <Sparkles className="w-3 h-3 text-trust-green" />
                <span>FREE GUJCAB SPECIAL BRIEFING</span>
              </span>
              <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-950 leading-tight">
                Wait! Speak To Our Advisor Before You Leave
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed px-1">
                Paperwork is complex, but we simplify it! Leave your number for a quick <strong>10-minute Gujarati voice match</strong>.
              </p>
            </div>

            {/* Form Fields */}
            <div className="space-y-3.5 text-left">
              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-2 text-[11px] text-red-700 font-semibold rounded">
                  ⚠️ {error}
                </div>
              )}
              
              {/* Name */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">Your Name</label>
                <input
                  id="exit-input-name"
                  type="text"
                  placeholder="e.g., Dilipbhai Gohil"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-trust-green/60 text-sm py-2.5 px-3.5 rounded-xl focus:outline-none"
                />
              </div>

              {/* Mobile Phone */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">Mobile Number</label>
                <input
                  id="exit-input-mobile"
                  type="tel"
                  maxLength={10}
                  placeholder="e.g., 98765 43210"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-trust-green/60 text-sm py-2.5 px-3.5 rounded-xl focus:outline-none"
                />
              </div>

              {/* Advisory Type */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">I am interested in</label>
                <select
                  id="exit-select-loan-type"
                  value={loanType}
                  onChange={(e) => setLoanType(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-trust-green/60 text-xs py-2 px-3 rounded-xl focus:outline-none"
                >
                  <option value="Home Loan Assistance">Home Loan Support</option>
                  <option value="Business Loan Assistance">Business Loan MSME</option>
                  <option value="Mudra Loan Assistance">Mudra Startup Desk</option>
                  <option value="Personal Loan Assistance">Personal Cash Option</option>
                </select>
              </div>
            </div>

            {/* Action buttons */}
            <div className="space-y-2.5 pt-2">
              <button
                type="submit"
                id="btn-exit-submit"
                className="w-full bg-trust-green hover:bg-trust-green-hover text-white font-extrabold text-sm py-3.5 rounded-xl shadow-lg shadow-trust-green/25 hover:shadow-trust-green/40 transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>Text Me On WhatsApp</span>
              </button>

              <button
                type="button"
                id="btn-exit-dismiss"
                onClick={() => setIsOpen(false)}
                className="text-xs text-slate-400 font-semibold hover:text-slate-600 underline block mx-auto py-1"
              >
                No thanks, I will prepare bank forms myself
              </button>
            </div>

            {/* Disclosures badges */}
            <div className="flex items-center justify-center space-x-4 text-[10px] text-slate-400 pt-1 border-t border-slate-100 font-medium">
              <span>🔒 100% Secure</span>
              <span>•</span>
              <span>🚫 No spam policy</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
