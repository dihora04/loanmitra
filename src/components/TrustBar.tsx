import { useState, useEffect, useRef } from 'react';
import { trustStats } from '../data/fintechData';
import { Sparkles, Star, Users, Building, ShieldCheck, Heart } from 'lucide-react';

interface CounterProps {
  finalVal: number;
  suffix: string;
}

function Counter({ finalVal, suffix }: CounterProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const end = finalVal;
    if (start === end) return;

    // Adjust step based on the size of finalVal
    const duration = 1500; // ms
    const increment = end / (duration / 16); // 16ms is ~1 frame

    let timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [finalVal, hasStarted]);

  return (
    <span ref={elementRef} className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-brand-blue tracking-tight">
      {count.toLocaleString('en-IN')}
      <span className="text-trust-green font-bold ml-0.5">{suffix}</span>
    </span>
  );
}

export default function TrustBar() {
  const getIcon = (id: string) => {
    switch (id) {
      case 'clients':
        return <Users className="w-5 h-5 text-trust-green" />;
      case 'partners':
        return <Building className="w-5 h-5 text-trust-green" />;
      case 'response':
        return <ShieldCheck className="w-5 h-5 text-trust-green" />;
      case 'support':
        return <Heart className="w-5 h-5 text-trust-green animate-pulse" />;
      default:
        return <Sparkles className="w-5 h-5 text-trust-green" />;
    }
  };

  return (
    <section id="trust-bar-section" className="relative -mt-10 sm:-mt-16 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-3xl shadow-xl shadow-slate-900/5 border border-slate-100 p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 divide-y-0 divide-x-0 md:divide-x divide-slate-100 divide-dashed">
          {trustStats.map((stat, i) => (
            <div 
              key={stat.id} 
              id={`trust-stat-${stat.id}`}
              className={`flex flex-col items-center text-center p-2 sm:p-4 transition-all duration-300 hover:scale-[1.03] ${
                i > 0 ? 'md:pl-6' : ''
              }`}
            >
              <div className="bg-trust-green-light w-10 h-10 rounded-xl flex items-center justify-center mb-3">
                {getIcon(stat.id)}
              </div>
              
              <div className="flex items-baseline justify-center mb-1">
                <Counter finalVal={stat.numberValue} suffix={stat.suffix} />
              </div>

              <h4 className="font-display font-semibold text-sm text-slate-800 mb-1">
                {stat.title}
              </h4>
              
              <p className="text-xs text-slate-500 leading-relaxed max-w-[210px]">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
