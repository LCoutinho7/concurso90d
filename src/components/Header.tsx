import React, { useState, useEffect } from 'react';
import { Shield, User, ChevronRight, Menu, X } from 'lucide-react';
import { Logo90 } from './Logo90';

interface HeaderProps {
  activeView: 'landing' | 'demo';
  setActiveView: (view: 'landing' | 'demo') => void;
  onOpenCheckout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeView, setActiveView, onOpenCheckout }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (activeView !== 'landing') {
      setActiveView('landing');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0A192F]/95 backdrop-blur-md shadow-lg py-3 text-white border-b border-slate-800'
          : 'bg-[#0A192F] py-4 text-white'
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between w-full gap-4">
          
          {/* Logo Section (Far Left) */}
          <div className="flex-1 flex items-center justify-start">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('hero');
              }}
              className="flex items-center gap-3 group cursor-pointer shrink-0"
            >
              <Logo90 className="h-9 w-auto text-white group-hover:scale-105 transition-transform" />
              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-lg sm:text-xl tracking-tight text-white flex items-center gap-1 leading-none">
                  CONCURSO<span className="text-[#22C55E]">90D</span>
                </span>
              </div>
            </a>
          </div>

          {/* Navigation Links Desktop (Centered) */}
          <nav className="hidden lg:flex items-center justify-center gap-6 xl:gap-8 text-xs xl:text-sm font-semibold text-slate-300">
            <button 
              onClick={() => scrollToSection('metodo')} 
              className="hover:text-[#22C55E] px-2.5 py-1 rounded-md hover:bg-slate-800/50 transition-all cursor-pointer whitespace-nowrap"
            >
              Método
            </button>
            <button 
              onClick={() => scrollToSection('cronograma')} 
              className="hover:text-[#22C55E] px-2.5 py-1 rounded-md hover:bg-slate-800/50 transition-all cursor-pointer whitespace-nowrap"
            >
              Cronograma 90D
            </button>
            <button 
              onClick={() => scrollToSection('comparativo')} 
              className="hover:text-[#22C55E] px-2.5 py-1 rounded-md hover:bg-slate-800/50 transition-all cursor-pointer whitespace-nowrap"
            >
              Comparativo
            </button>
            <button 
              onClick={() => scrollToSection('modulos')} 
              className="hover:text-[#22C55E] px-2.5 py-1 rounded-md hover:bg-slate-800/50 transition-all cursor-pointer whitespace-nowrap"
            >
              Módulos
            </button>
            <button 
              onClick={() => scrollToSection('calculadora')} 
              className="hover:text-[#22C55E] px-2.5 py-1 rounded-md hover:bg-slate-800/50 transition-all cursor-pointer whitespace-nowrap"
            >
              Calculadora ROI
            </button>
            <button 
              onClick={() => scrollToSection('depoimentos')} 
              className="hover:text-[#22C55E] px-2.5 py-1 rounded-md hover:bg-slate-800/50 transition-all cursor-pointer whitespace-nowrap"
            >
              Aprovados
            </button>
            <button 
              onClick={() => scrollToSection('faq')} 
              className="hover:text-[#22C55E] px-2.5 py-1 rounded-md hover:bg-slate-800/50 transition-all cursor-pointer whitespace-nowrap"
            >
              FAQ
            </button>
          </nav>

          {/* Action CTAs (Far Right) */}
          <div className="flex-1 flex items-center justify-end gap-3 sm:gap-4 shrink-0">
            {/* Primary Action Button */}
            <button
              onClick={onOpenCheckout}
              className="hidden md:inline-flex items-center gap-2 bg-[#22C55E] hover:bg-[#16A34A] text-[#0A192F] font-heading font-bold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-xl shadow-lg shadow-emerald-950/40 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Matricular-se Agora</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Mobile menu toggle button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg focus:outline-none transition-colors"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A192F] border-b border-slate-800 px-4 pt-3 pb-6 mt-3 space-y-3 shadow-xl">
          <div className="flex flex-col space-y-2 text-sm text-slate-200">
            <button onClick={() => scrollToSection('metodo')} className="text-left py-2 hover:text-[#22C55E]">
              O Método
            </button>
            <button onClick={() => scrollToSection('cronograma')} className="text-left py-2 hover:text-[#22C55E]">
              Cronograma de 90 Dias
            </button>
            <button onClick={() => scrollToSection('comparativo')} className="text-left py-2 hover:text-[#22C55E]">
              Método Tradicional vs 90D
            </button>
            <button onClick={() => scrollToSection('modulos')} className="text-left py-2 hover:text-[#22C55E]">
              Módulos e Aulas
            </button>
            <button onClick={() => scrollToSection('calculadora')} className="text-left py-2 hover:text-[#22C55E]">
              Calculadora de ROI
            </button>
            <button onClick={() => scrollToSection('depoimentos')} className="text-left py-2 hover:text-[#22C55E]">
              Histórias de Aprovados
            </button>
            <button onClick={() => scrollToSection('faq')} className="text-left py-2 hover:text-[#22C55E]">
              Perguntas Frequentes
            </button>
          </div>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenCheckout();
            }}
            className="w-full mt-4 bg-[#22C55E] text-[#0A192F] font-heading font-bold text-sm py-3 rounded-lg flex items-center justify-center gap-2"
          >
            <span>Garantir Vaga com 70% Off</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
};
