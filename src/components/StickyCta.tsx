import React, { useState, useEffect } from 'react';
import { Zap, ArrowRight, ShieldCheck } from 'lucide-react';

interface StickyCtaProps {
  onOpenCheckout: () => void;
}

export const StickyCta: React.FC<StickyCtaProps> = ({ onOpenCheckout }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0A192F]/95 border-t border-slate-800 p-3 sm:p-4 backdrop-blur-md shadow-2xl animate-fade-in-up">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        
        <div className="hidden md:flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#22C55E] flex items-center justify-center text-[#0A192F] font-bold">
            <Zap className="w-5 h-5 fill-current" />
          </div>
          <div>
            <span className="font-heading font-extrabold text-sm text-white block">
              Método Concurso90D • Turma 2026
            </span>
            <span className="text-xs text-slate-300">
              De <span className="line-through">R$ 997</span> por apenas <strong>12x de R$ 29,70</strong>
            </span>
          </div>
        </div>

        <div className="w-full md:w-auto flex items-center gap-3">
          <button
            onClick={onOpenCheckout}
            className="w-full md:w-auto bg-[#22C55E] hover:bg-[#16A34A] text-[#0A192F] font-heading font-black text-xs sm:text-sm px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Garantir Vaga com 70% Off</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
