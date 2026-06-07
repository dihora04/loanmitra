import { PhoneCall, MessageSquare, CheckCircle2 } from 'lucide-react';

interface StickyMobileCTAProps {
  onCheckEligibility: () => void;
  onOpenWhatsApp: () => void;
}

export default function StickyMobileCTA({ onCheckEligibility, onOpenWhatsApp }: StickyMobileCTAProps) {
  return (
    <div
      id="mobile-sticky-bar"
      className="md:hidden fixed bottom-1 left-2 right-2 z-40 transition-all duration-300 transform animate-slide-up"
    >
      <div className="bg-brand-blue/95 backdrop-blur-md rounded-2xl p-3 border border-white/15 shadow-2xl flex items-center justify-between space-x-3">
        {/* Help Badge info on left */}
        <div className="flex flex-col text-left pl-1.5 flex-shrink-0">
          <span className="text-[9px] text-trust-green font-bold uppercase tracking-wider">
            LoanMitra Help
          </span>
          <span className="text-[11px] text-white font-extrabold tracking-tight">
            Free Check
          </span>
        </div>

        {/* Buttons */}
        <div className="flex items-center space-x-2 flex-grow justify-end">
          {/* WhatsApp Action */}
          <button
            id="btn-sticky-mobile-whatsapp"
            onClick={onOpenWhatsApp}
            className="flex items-center justify-center space-x-1.5 bg-[#25D366] hover:bg-[#20ba56] text-white text-xs font-bold py-2.5 px-3 rounded-xl shadow-md transition-all cursor-pointer"
            title="Chat with WhatsApp Team"
          >
            <MessageSquare className="w-4 h-4 fill-white" />
            <span>WhatsApp</span>
          </button>

          {/* Primary Action Button */}
          <button
            id="btn-sticky-mobile-eligibility"
            onClick={onCheckEligibility}
            className="flex items-center justify-center space-x-1 bg-trust-green hover:bg-trust-green-hover text-white text-xs font-bold py-2.5 px-4 rounded-xl shadow-md transition-all cursor-pointer flex-grow"
          >
            <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Check My Score</span>
          </button>
        </div>
      </div>
    </div>
  );
}
