import React, { useState } from 'react';
import { AnimatedCounter } from './AnimatedCounter';
import { HERO_STATS } from '../data/mockData';
import { Play, ShieldCheck, CheckCircle2, Award, Zap, Sparkles, ArrowRight, Star } from 'lucide-react';

interface HeroSectionProps {
  onOpenCheckout: () => void;
  onOpenQuiz: () => void;
  onOpenDemo: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenCheckout,
  onOpenQuiz,
  onOpenDemo
}) => {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  return (
    <section id="hero" className="relative bg-[#0A192F] text-white pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden border-b border-slate-800">
      {/* Subtle Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#22C55E]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Notification Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 bg-slate-800/80 hover:bg-slate-800 border border-emerald-500/30 rounded-full px-4 py-1.5 backdrop-blur-sm text-xs font-semibold text-emerald-400 shadow-inner transition-all cursor-pointer" onClick={onOpenQuiz}>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-white font-medium">Turma Acelerada 2026:</span>
            <span>Inscrições Abertas para Concursos Federais e Estaduais</span>
            <ArrowRight className="w-3.5 h-3.5 ml-0.5 text-emerald-400" />
          </div>
        </div>

        {/* Main Hero Title */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.15]">
            Aprovação em Concursos Públicos Não É Sorte.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22C55E] via-emerald-400 to-green-300">
              É Método Estratégico em 90 Dias.
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-300 max-w-2.5xl mx-auto font-normal leading-relaxed">
            Elimine a leitura passiva de PDFs gigantes e o esquecimento de conteúdo. O ecossistema{' '}
            <strong className="text-white font-semibold underline decoration-[#22C55E] decoration-2 underline-offset-4">
              Concurso90D
            </strong>{' '}
            utiliza Estudo Ativo e Repetição Espaçada para colocar você no topo da lista de aprovados.
          </p>

          {/* Action Button Row */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenCheckout}
              className="w-full sm:w-auto bg-[#22C55E] hover:bg-[#16A34A] text-[#0A192F] font-heading font-black text-base sm:text-lg px-8 py-4 rounded-xl shadow-xl shadow-[#22C55E]/20 hover:scale-[1.03] active:scale-[0.98] transition-all flex items-center justify-center gap-3 cursor-pointer group"
            >
              <Zap className="w-5 h-5 fill-current text-[#0A192F]" />
              <span>Garantir Acesso Imediato ao Método</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onOpenQuiz}
              className="w-full sm:w-auto bg-slate-800/90 hover:bg-slate-800 text-white font-heading font-semibold text-sm sm:text-base px-6 py-4 rounded-xl border border-slate-700 hover:border-emerald-500/50 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Diagnóstico do Concurseiro (2 min)</span>
            </button>
          </div>

          {/* Small Guarantee Callout */}
          <div className="flex items-center justify-center gap-6 text-xs text-slate-400 pt-2">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#22C55E]" />
              Garantia de 7 Dias Riscos Zero
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
              Acesso Vitalício + Atualizações de Edital
            </span>
          </div>
        </div>

        {/* Video VSL Preview Card */}
        <div className="mt-12 max-w-4xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-900/90 shadow-2xl group">
            
            {/* Top Video Header */}
            <div className="bg-slate-950/80 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                <span className="font-semibold text-white">AULA ESTRATÉGICA SECRETA (11 MIN)</span>
              </div>
              <span className="text-emerald-400 font-mono font-medium">90D / Método de Aprovação Rápida</span>
            </div>

            {/* Video Thumbnail Screen */}
            <div className="relative aspect-video bg-gradient-to-br from-slate-950 via-slate-900 to-[#0A192F] flex flex-col items-center justify-center p-6 text-center">
              
              {!isVideoPlaying ? (
                <>
                  <img
                    src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1200"
                    alt="Vídeo explicativo do método Concurso90D"
                    className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Play Button Overlay */}
                  <button
                    onClick={() => setIsVideoPlaying(true)}
                    className="relative z-10 w-20 h-20 rounded-full bg-[#22C55E] hover:bg-[#16A34A] text-[#0A192F] flex items-center justify-center shadow-2xl shadow-[#22C55E]/40 hover:scale-110 active:scale-95 transition-all cursor-pointer group/btn"
                  >
                    <Play className="w-8 h-8 fill-current ml-1" />
                  </button>

                  <div className="relative z-10 mt-6 max-w-lg space-y-2">
                    <span className="inline-block bg-[#0A192F]/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-emerald-400 border border-emerald-500/30">
                      ASSISTA AGORA ANTES DE ESTUDAR O PRÓXIMO PDF
                    </span>
                    <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">
                      Como Passar em Concursos Estudando 3x Menos Páginas
                    </h3>
                  </div>
                </>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-black/90 p-4 relative">
                  <div className="text-left w-full max-w-md space-y-4 text-slate-200">
                    <div className="flex items-center justify-between text-xs text-emerald-400 border-b border-slate-800 pb-2">
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                        AULA EM REPRODUÇÃO
                      </span>
                      <button
                        onClick={() => setIsVideoPlaying(false)}
                        className="text-slate-400 hover:text-white underline text-xs"
                      >
                        Pausar
                      </button>
                    </div>
                    <p className="text-sm sm:text-base font-medium leading-relaxed italic text-white">
                      "O maior erro dos concurseiros é achar que quantidade de horas equivale a pontos na prova. No Concurso90D, ensinamos você a aplicar a Engenharia Reversa..."
                    </p>
                    <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg text-xs space-y-1">
                      <p className="font-semibold text-emerald-400">💡 Principais Tópicos do Vídeo:</p>
                      <ul className="list-disc list-inside text-slate-300 space-y-1">
                        <li>Por que PDFs de 300 páginas matam sua retenção</li>
                        <li>Como funciona o ciclo de Repetição Espaçada</li>
                        <li>A técnica dos 50 minutos de Estudo Ativo</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* DYNAMIC GROWING NUMBERS GRID (HERO STATS) */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.id}
              className="bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-5 sm:p-6 text-center transition-all hover:bg-slate-900/90 shadow-lg group"
            >
              <div className="text-2xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-[#22C55E] tracking-tight group-hover:scale-105 transition-transform">
                <AnimatedCounter
                  value={stat.value}
                  duration={2.5}
                  decimals={stat.decimals || 0}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </div>
              <div className="mt-2 text-xs sm:text-sm font-heading font-bold text-white tracking-wide">
                {stat.label}
              </div>
              <div className="mt-1 text-[11px] text-slate-400 line-clamp-2">
                {stat.sublabel}
              </div>
            </div>
          ))}
        </div>

        {/* Trust rating badge below stats */}
        <div className="mt-8 text-center flex flex-col sm:flex-row items-center justify-center gap-2 text-xs text-slate-300">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>
          <span className="font-semibold text-white">4.9/5 estrelas</span>
          <span className="text-slate-500 hidden sm:inline">•</span>
          <span>Selo de Excelência em Aprovações de Concursos em 2026</span>
        </div>

      </div>
    </section>
  );
};
