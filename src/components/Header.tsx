import { useState, useEffect } from 'react';
import { Phone, MessageSquare, Menu, X, Building, Database } from 'lucide-react';

interface HeaderProps {
  onCheckEligibility: () => void;
  onOpenLeadsDashboard: () => void;
  leadsCount: number;
  onOpenWeb3Modal: () => void;
}

export default function Header({ onCheckEligibility, onOpenLeadsDashboard, leadsCount, onOpenWeb3Modal }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      id="header-nav"
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled 
          ? 'bg-brand-blue/95 border-b border-white/10 shadow-lg text-white backdrop-blur-md py-3' 
          : 'bg-transparent text-white py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="bg-trust-green flex items-center justify-center w-10 h-10 rounded-xl shadow-lg shadow-trust-green/20">
              <Building className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-display font-extrabold text-2xl tracking-tight text-white">
                  Loan<span className="text-trust-green">Mitra</span>
                </span>
                <span className="hidden sm:inline bg-white/10 text-[10px] text-trust-green font-semibold py-0.5 px-2 rounded-full border border-trust-green/30">
                  Gujarat Partner
                </span>
              </div>
              <p className="text-[10px] text-slate-300 tracking-wider uppercase font-medium -mt-1 hidden sm:block">
                Trusted Advisory • Bhavnagar
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <button
              onClick={() => scrollToSection('loan-services')}
              className="text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              લોન સેવાઓ (Services)
            </button>
            <button
              onClick={() => scrollToSection('why-choose-us')}
              className="text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              લોનમિત્ર શા માટે? (Why Us)
            </button>
            <button
              onClick={() => scrollToSection('process-flow')}
              className="text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              પદ્ધતિ (How It Works)
            </button>
            <button
              onClick={() => scrollToSection('testimonials-section')}
              className="text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              ગ્રાહકોના અભિપ્રાય (Success)
            </button>
            <button
              onClick={() => scrollToSection('faq-section')}
              className="text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              પ્રશ્નોત્તરી (FAQs)
            </button>
          </nav>

          {/* Desktop Call/CTA */}
          <div className="hidden md:flex items-center space-x-4">
            {leadsCount > 0 && (
              <button
                id="btn-leads-dashboard-trigger"
                onClick={onOpenLeadsDashboard}
                className="flex items-center space-x-1.5 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-3 py-1.5 rounded-lg border border-slate-700/60 transition-all cursor-pointer shadow-sm relative group"
                title="View captured leads in browser database"
              >
                <Database className="w-3.5 h-3.5 text-trust-green" />
                <span>My Leads ({leadsCount})</span>
                <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-trust-green opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-trust-green"></span>
                </span>
              </button>
            )}

            <a
              id="call-expert-header"
              href="tel:+919876543210"
              className="flex items-center text-slate-200 hover:text-white text-sm transition-colors mr-2"
            >
              <Phone className="w-4 h-4 text-trust-green mr-1.5 animate-pulse" />
              <span className="font-semibold">+91 98765 43210</span>
            </a>

            <button
              id="partner-web3-login-header"
              onClick={onOpenWeb3Modal}
              className="bg-slate-900 border border-slate-700/50 hover:bg-slate-800 text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition-all text-center cursor-pointer flex items-center gap-1.5"
              title="Partner Login via MetaMask Web3 authentication"
            >
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse"></span>
              <span>ભાગીદાર લોગિન (Partner)</span>
            </button>

            <button
              id="header-cta-eligibility"
              onClick={onCheckEligibility}
              className="bg-trust-green hover:bg-trust-green-hover text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-trust-green/10 hover:shadow-trust-green/25 transition-all text-center cursor-pointer"
            >
              યોગ્યતા ક્રેડિટ ચેકિંગ (Check Eligibility)
            </button>
          </div>

          {/* Mobile Right Icons (Hamburger & Leads) */}
          <div className="flex items-center md:hidden space-x-2">
            {leadsCount > 0 && (
              <button
                id="btn-mobile-leads-trigger"
                onClick={onOpenLeadsDashboard}
                className="p-2 text-trust-green bg-white/5 rounded-lg cursor-pointer"
                title="View captured leads"
              >
                <Database className="w-5 h-5" />
              </button>
            )}

            <button
              id="mobile-menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 text-slate-300 hover:text-white focus:outline-none cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-brand-blue border-t border-white/10 px-4 pt-4 pb-6 space-y-4">
          <div className="grid grid-cols-2 gap-2 pb-2">
            <button
              id="mobile-drawer-services"
              onClick={() => scrollToSection('loan-services')}
              className="text-left text-slate-300 hover:text-white hover:bg-white/5 p-2 rounded-lg text-sm font-semibold transition-colors"
            >
              Services
            </button>
            <button
              id="mobile-drawer-why"
              onClick={() => scrollToSection('why-choose-us')}
              className="text-left text-slate-300 hover:text-white hover:bg-white/5 p-2 rounded-lg text-sm font-semibold transition-colors"
            >
              Why LoanMitra
            </button>
            <button
              id="mobile-drawer-process"
              onClick={() => scrollToSection('process-flow')}
              className="text-left text-slate-300 hover:text-white hover:bg-white/5 p-2 rounded-lg text-sm font-semibold transition-colors"
            >
              How It Works
            </button>
            <button
              id="mobile-drawer-testimonials"
              onClick={() => scrollToSection('testimonials-section')}
              className="text-slate-300 text-left hover:text-white hover:bg-white/5 p-2 rounded-lg text-sm font-semibold transition-colors"
            >
              Success Stories
            </button>
            <button
              id="mobile-drawer-faq"
              onClick={() => scrollToSection('faq-section')}
              className="text-slate-300 text-left hover:text-white hover:bg-white/5 p-2 rounded-lg text-sm font-semibold transition-colors col-span-2"
            >
              FAQs & Help Desk
            </button>
          </div>

          <div className="h-[1px] bg-white/10 my-1"></div>

          <div className="flex flex-col space-y-3">
            <a
              id="mobile-drawer-tel"
              href="tel:+919876543210"
              className="flex items-center justify-center py-2.5 px-4 bg-white/5 border border-white/10 rounded-xl text-slate-200 text-sm font-bold"
            >
              <Phone className="w-4 h-4 text-trust-green mr-2" />
              Call Support: +91 98765 43210
            </a>

            <button
              id="mobile-drawer-partner-login"
              onClick={() => {
                setMenuOpen(false);
                onOpenWeb3Modal();
              }}
              className="bg-slate-900 border border-slate-700/40 text-white font-bold py-3 px-4 rounded-xl text-center flex items-center justify-center gap-2"
            >
              <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
              <span>Partner Web3 Login</span>
            </button>

            <button
              id="mobile-drawer-cta-eligibility"
              onClick={() => {
                setMenuOpen(false);
                onCheckEligibility();
              }}
              className="bg-trust-green hover:bg-trust-green-hover text-white font-bold py-3 px-4 rounded-xl text-center shadow-md shadow-trust-green/20"
            >
              Check Eligibility Online
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
