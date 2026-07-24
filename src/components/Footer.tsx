import React from 'react';
import { ShieldCheck, Lock, Mail, ChevronUp } from 'lucide-react';
import { Logo90 } from './Logo90';

interface FooterProps {
  onOpenCheckout: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCheckout }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#06101f] text-slate-400 py-12 border-t border-slate-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800">
          
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <Logo90 className="h-8 w-auto text-white" />
            <span className="font-heading font-extrabold text-lg text-white">
              CONCURSO<span className="text-[#22C55E]">90D</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-slate-300">
            <a href="#metodo" className="hover:text-[#22C55E] transition-colors">Método</a>
            <a href="#cronograma" className="hover:text-[#22C55E] transition-colors">Cronograma</a>
            <a href="#comparativo" className="hover:text-[#22C55E] transition-colors">Comparativo</a>
            <a href="#modulos" className="hover:text-[#22C55E] transition-colors">Módulos</a>
            <a href="#calculadora" className="hover:text-[#22C55E] transition-colors">Calculadora ROI</a>
            <a href="#depoimentos" className="hover:text-[#22C55E] transition-colors">Depoimentos</a>
            <a href="#faq" className="hover:text-[#22C55E] transition-colors">FAQ</a>
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors flex items-center gap-1 cursor-pointer"
          >
            <ChevronUp className="w-4 h-4" />
            <span>Voltar ao Topo</span>
          </button>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left text-slate-500">
          <p className="max-w-2xl leading-relaxed">
            Concurso90D © 2026. Todos os direitos reservados. Este produto não garante a obtenção de resultados sem a dedicação e aplicação do estudante às orientações do método. As marcas de órgãos públicos citadas pertencem aos seus respectivos órgãos institucionais.
          </p>

          <div className="flex items-center gap-4 text-slate-400">
            <span className="flex items-center gap-1">
              <Lock className="w-3.5 h-3.5 text-[#22C55E]" />
              SSL 256-Bit
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#22C55E]" />
              Garantia 7D
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
