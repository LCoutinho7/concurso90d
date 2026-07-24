import React from 'react';
import { TIMELINE_PHASES } from '../data/mockData';
import { CheckCircle2, Calendar, Target, Zap, Trophy, ShieldCheck } from 'lucide-react';

export const Timeline90D: React.FC = () => {
  return (
    <section id="metodo" className="py-20 bg-[#0A192F] text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block px-3 py-1 bg-slate-800 text-emerald-400 border border-emerald-500/30 text-xs font-heading font-bold rounded-full uppercase tracking-wider">
            Arquitetura de Aprovação
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            As 3 Fases do Método Concurso90D
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Um mapa de execução sem improviso. Cada semana possui um objetivo cognitivo exato para garantir que você chegue no dia da prova em pico de rendimento.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {TIMELINE_PHASES.map((phase) => (
            <div
              key={phase.phaseNumber}
              className="relative bg-slate-900/90 border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-6 sm:p-8 space-y-6 flex flex-col justify-between transition-all hover:bg-slate-900 shadow-xl group"
            >
              
              {/* Phase Badge */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-xl bg-[#22C55E] text-[#0A192F] font-heading font-black text-xl flex items-center justify-center shadow-md">
                    0{phase.phaseNumber}
                  </span>
                  <span className="text-xs font-heading font-bold text-emerald-400 bg-slate-800/80 px-3 py-1 rounded-full border border-slate-700">
                    {phase.daysRange}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-xl text-white leading-snug">
                  {phase.title}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {phase.description}
                </p>
              </div>

              {/* Milestones list */}
              <div className="space-y-3 pt-4 border-t border-slate-800">
                <div className="text-xs font-heading font-bold text-slate-400 uppercase tracking-wider">
                  Entregáveis da Fase:
                </div>
                <ul className="space-y-2 text-xs text-slate-300">
                  {phase.milestones.map((m, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer Method Badge */}
              <div className="pt-4 border-t border-slate-800/60">
                <div className="bg-slate-800/60 px-3 py-2 rounded-lg text-xs font-semibold text-emerald-300 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#22C55E]" />
                  <span>Método Chave: {phase.activeMethod}</span>
                </div>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};
