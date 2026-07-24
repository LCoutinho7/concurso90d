import React, { useState } from 'react';
import { MODULES_LIST } from '../data/mockData';
import { ModuleItem } from '../types';
import { Brain, Target, Zap, Clock, Trophy, ChevronDown, ChevronUp, PlayCircle, CheckCircle } from 'lucide-react';

interface ModulesSectionProps {
  onOpenCheckout: () => void;
}

export const ModulesSection: React.FC<ModulesSectionProps> = ({ onOpenCheckout }) => {
  const [expandedModuleId, setExpandedModuleId] = useState<number | null>(1);

  const getModuleIcon = (iconName: string) => {
    switch (iconName) {
      case 'Brain':
        return <Brain className="w-6 h-6 text-[#22C55E]" />;
      case 'Target':
        return <Target className="w-6 h-6 text-[#22C55E]" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-[#22C55E]" />;
      case 'Clock':
        return <Clock className="w-6 h-6 text-[#22C55E]" />;
      case 'Trophy':
        return <Trophy className="w-6 h-6 text-[#22C55E]" />;
      default:
        return <Brain className="w-6 h-6 text-[#22C55E]" />;
    }
  };

  return (
    <section id="modulos" className="py-20 bg-[#fbf9fb] text-[#1e293b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block px-3 py-1 bg-emerald-100 text-[#006e2f] text-xs font-heading font-bold rounded-full uppercase tracking-wider">
            Conteúdo Programático Completo
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight">
            O Que Você Vai Aprender em Cada Módulo
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Aulas diretas ao ponto, sem enrolação teórica, acompanhadas de mapas mentais e resumos prontos para download.
          </p>
        </div>

        {/* Modules Accordion / Cards List */}
        <div className="mt-14 max-w-4xl mx-auto space-y-4">
          {MODULES_LIST.map((module) => {
            const isExpanded = expandedModuleId === module.id;

            return (
              <div
                key={module.id}
                className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isExpanded
                    ? 'border-[#22C55E] shadow-lg ring-1 ring-[#22C55E]/30'
                    : 'border-slate-200 hover:border-slate-300 shadow-sm'
                }`}
              >
                {/* Header Toggle */}
                <button
                  onClick={() => setExpandedModuleId(isExpanded ? null : module.id)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#0A192F] flex items-center justify-center shrink-0 shadow-md">
                      {getModuleIcon(module.icon)}
                    </div>

                    <div>
                      <div className="flex items-center gap-3 text-xs text-slate-500 font-semibold mb-1">
                        <span>{module.duration}</span>
                        <span>•</span>
                        <span>{module.lessonsCount} Videoaulas</span>
                      </div>
                      <h3 className="font-heading font-bold text-base sm:text-lg text-[#0A192F]">
                        {module.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:text-slate-900 shrink-0">
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </button>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="px-6 pb-6 pt-2 border-t border-slate-100 bg-slate-50/50 space-y-4 text-sm">
                    <p className="text-slate-700 leading-relaxed font-normal">
                      {module.description}
                    </p>

                    <div>
                      <div className="text-xs font-heading font-bold text-[#0A192F] uppercase tracking-wider mb-2">
                        Destaques das Aulas deste Módulo:
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {module.highlights.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200">
                            <CheckCircle className="w-4 h-4 text-[#22C55E] shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className="mt-12 text-center">
          <button
            onClick={onOpenCheckout}
            className="bg-[#22C55E] hover:bg-[#16A34A] text-[#0A192F] font-heading font-bold text-sm px-8 py-3.5 rounded-xl shadow-lg hover:scale-105 transition-all cursor-pointer"
          >
            Acessar Todos os 5 Módulos + Bônus Agora
          </button>
        </div>

      </div>
    </section>
  );
};
