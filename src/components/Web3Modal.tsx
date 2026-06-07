import React from 'react';
import { X, ShieldAlert, KeyRound, Globe, HelpCircle } from 'lucide-react';
import MetaMaskVerification from './MetaMaskVerification';

interface Web3ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onWalletConnected?: (address: string) => void;
}

export default function Web3Modal({ isOpen, onClose, onWalletConnected }: Web3ModalProps) {
  if (!isOpen) return null;

  return (
    <div id="web3-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dynamic backdrop */}
      <div className="absolute inset-0 bg-[#0F172A]/80 backdrop-blur-md cursor-pointer" onClick={onClose}></div>

      {/* Modern modular card */}
      <div className="bg-white rounded-3xl w-full max-w-md relative z-10 shadow-2xl border border-slate-200/80 overflow-hidden flex flex-col transition-all duration-300">
        {/* Sleek top banner */}
        <div className="bg-[#0F172A] text-white p-5 flex items-center justify-between border-b border-white/5 relative overflow-hidden">
          {/* Accent decoration */}
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#16A34A]/20 rounded-full blur-xl pointer-events-none"></div>

          <div className="flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 bg-[#16A34A]/20 rounded-xl flex items-center justify-center text-[#16A34A]">
              <KeyRound className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="font-sans font-bold text-base tracking-tight leading-none">
                Partner Security Portal
              </h3>
              <p className="text-[10px] text-slate-400 mt-1">
                LoanMitra Decentralized Authorization Node
              </p>
            </div>
          </div>

          <button
            id="btn-close-web3-modal"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer relative z-10"
            aria-label="Close portal modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content body */}
        <div className="p-6 space-y-6">
          <div className="text-center sm:text-left">
            <h4 className="text-sm font-bold text-slate-900">
              Web3 Cryptographic Authorization
            </h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Verify administrative and advisory partner credentials instantly via the Ethereum distributed ledger. Connecting with MetaMask protects transaction audits with zero database dependencies.
            </p>
          </div>

          {/* Embedded Web3 connection component */}
          <MetaMaskVerification onWalletConnected={onWalletConnected} />

          {/* Advisory warning info footer */}
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 space-y-2.5">
            <h5 className="text-[11px] font-bold text-slate-700 flex items-center gap-1.5 uppercase tracking-wider">
              <ShieldAlert className="w-3.5 h-3.5 text-[#16A34A] stroke-[2.5]" />
              Partner Compliance & Advisory
            </h5>
            <p className="text-[10px] text-slate-500 leading-normal">
              Digital signature connection is read-only. No gas fees or smart contract transaction prompts will ever occur for advisory check workflows. Keep your seed phrases secret.
            </p>
          </div>
        </div>

        {/* Action footer */}
        <div className="bg-slate-50 border-t border-slate-100 px-6 py-4 flex items-center justify-between text-xs font-semibold text-slate-400 lowercase select-none">
          <span className="flex items-center gap-1">
            <Globe className="w-3.5 h-3.5 text-[#16A34A]" />
            Bhavnagar Advisory Hub
          </span>
          <span className="text-[10px] uppercase font-bold tracking-tight text-slate-300">
            Node: Live v1.0
          </span>
        </div>
      </div>
    </div>
  );
}
