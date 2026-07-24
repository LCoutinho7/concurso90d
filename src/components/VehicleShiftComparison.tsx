import React from 'react';
import { COMPARISON_ROWS } from '../data/mockData';
import { XCircle, CheckCircle2, AlertTriangle, Sparkles, ArrowRight } from 'lucide-react';

interface VehicleShiftComparisonProps {
  onOpenCheckout: () => void;
}

export const VehicleShiftComparison: React.FC<VehicleShiftComparisonProps> = ({ onOpenCheckout }) => {
  return (
    <section id="comparativo" className="py-20 bg-[#fbf9fb] text-[#1e293b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block px-3 py-1 bg-emerald-100 text-[#006e2f] text-xs font-heading font-bold rounded-full uppercase tracking-wider">
            A Mudança de Veículo
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight">
            Por Que 92% dos Concurseiros Reprovam e Como Ficar nos Top 8%
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            A diferença entre o estudante eterno e o aprovado em 90 dias não é inteligência, é o método de processamento de informação.
          </p>
        </div>

        {/* Comparison Table / Cards */}
        <div className="mt-14 max-w-5xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          
          {/* Table Header */}
          <div className="grid grid-cols-1 md:grid-cols-12 bg-[#0A192F] text-white p-4 sm:p-6 text-sm font-heading font-bold items-center border-b border-slate-800">
            <div className="md:col-span-4 text-slate-300 uppercase tracking-wider text-xs font-semibold">
              Aspecto de Estudo
            </div>
            <div className="md:col-span-4 text-red-400 flex items-center gap-2 mt-2 md:mt-0">
              <XCircle className="w-4 h-4 text-red-500 shrink-0" />
              <span>Método Tradicional (Exaustivo)</span>
            </div>
            <div className="md:col-span-4 text-emerald-400 flex items-center gap-2 mt-2 md:mt-0 font-extrabold text-base">
              <CheckCircle2 className="w-5 h-5 text-[#22C55E] shrink-0" />
              <span>Método Concurso90D</span>
            </div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-slate-100">
            {COMPARISON_ROWS.map((row, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 md:grid-cols-12 p-4 sm:p-6 text-sm items-center transition-colors hover:bg-slate-50 ${
                  index % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'
                }`}
              >
                {/* Feature Label */}
                <div className="md:col-span-4 font-heading font-bold text-[#0A192F] pr-4 mb-2 md:mb-0">
                  {row.feature}
                </div>

                {/* Traditional Bad Method */}
                <div className="md:col-span-4 text-slate-600 bg-red-50/50 p-3 rounded-lg border border-red-100/60 md:bg-transparent md:border-0 md:p-0 mb-3 md:mb-0 flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm">{row.traditional}</span>
                </div>

                {/* Concurso90D Winner Method */}
                <div className="md:col-span-4 font-semibold text-[#0A192F] bg-emerald-50/80 p-3.5 rounded-xl border border-emerald-200/80 md:bg-emerald-50/50 flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#22C55E] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-900">{row.concurso90D}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Table Footer Callout */}
          <div className="bg-slate-900 text-white p-6 text-center space-y-4 border-t border-slate-800">
            <div className="flex items-center justify-center gap-2 text-emerald-400 font-heading font-bold text-sm sm:text-base">
              <Sparkles className="w-5 h-5" />
              <span>Resultado: Menos 60% de tempo desperdiçado e 3x mais retenção na hora da prova.</span>
            </div>
            <button
              onClick={onOpenCheckout}
              className="inline-flex items-center gap-2 bg-[#22C55E] hover:bg-[#16A34A] text-[#0A192F] font-heading font-bold text-sm px-6 py-3 rounded-lg shadow-md hover:scale-105 transition-all cursor-pointer"
            >
              <span>Migrar para o Método Concurso90D</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
