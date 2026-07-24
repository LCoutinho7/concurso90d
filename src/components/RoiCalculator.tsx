import React, { useState } from 'react';
import { Calculator, TrendingUp, Clock, DollarSign, Sparkles, ArrowRight } from 'lucide-react';

interface RoiCalculatorProps {
  onOpenCheckout: () => void;
}

export const RoiCalculator: React.FC<RoiCalculatorProps> = ({ onOpenCheckout }) => {
  const [weeklyHours, setWeeklyHours] = useState<number>(20);
  const [targetSalary, setTargetSalary] = useState<number>(8500);

  // ROI Math
  // Traditional method takes approx 18-24 months. Concurso90D takes ~3-6 months.
  const monthsSaved = Math.round(14 * (weeklyHours / 20));
  const additionalEarnings = targetSalary * monthsSaved;
  const hoursSavedFromPdf = Math.round(weeklyHours * 36);

  const formatBrl = (val: number) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  return (
    <section id="calculadora" className="py-20 bg-[#0A192F] text-white border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block px-3 py-1 bg-slate-800 text-emerald-400 border border-emerald-500/30 text-xs font-heading font-bold rounded-full uppercase tracking-wider">
            Calculadora de Retorno de Estudo (ROI)
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Veja Quanto Dinheiro e Tempo Você Economiza ao Antecipar sua Nomeação
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Cada mês a mais estudando com métodos errados é um salário de concursado que deixa de entrar na sua conta bancária.
          </p>
        </div>

        {/* Calculator Box */}
        <div className="mt-12 bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 max-w-4xl mx-auto shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            
            {/* Inputs Column */}
            <div className="space-y-6 border-b md:border-b-0 md:border-r border-slate-800 md:pr-8 pb-6 md:pb-0">
              
              {/* Target Salary Slider */}
              <div>
                <div className="flex justify-between items-center mb-2 text-xs font-heading font-bold uppercase tracking-wider text-slate-300">
                  <span>Salário do Concurso Alvo:</span>
                  <span className="text-emerald-400 text-sm font-extrabold">{formatBrl(targetSalary)}</span>
                </div>
                <input
                  type="range"
                  min="4000"
                  max="25000"
                  step="500"
                  value={targetSalary}
                  onChange={(e) => setTargetSalary(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#22C55E]"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>R$ 4.000 (Técnico)</span>
                  <span>R$ 12.000 (Analista)</span>
                  <span>R$ 25.000 (Auditor/Del)</span>
                </div>
              </div>

              {/* Weekly Hours Slider */}
              <div>
                <div className="flex justify-between items-center mb-2 text-xs font-heading font-bold uppercase tracking-wider text-slate-300">
                  <span>Horas de Estudo por Semana:</span>
                  <span className="text-emerald-400 text-sm font-extrabold">{weeklyHours}h / semana</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="40"
                  step="2"
                  value={weeklyHours}
                  onChange={(e) => setWeeklyHours(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#22C55E]"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>10h/sem (Part-time)</span>
                  <span>25h/sem (Média)</span>
                  <span>40h/sem (Full-time)</span>
                </div>
              </div>

            </div>

            {/* Calculated Output Column */}
            <div className="space-y-6 text-center md:text-left">
              
              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4">
                
                <div className="flex items-center gap-2 text-emerald-400 font-heading font-bold text-xs uppercase tracking-wider">
                  <TrendingUp className="w-4 h-4 text-[#22C55E]" />
                  <span>Seu Ganho Estimado com o Método:</span>
                </div>

                <div className="space-y-1">
                  <div className="text-3xl sm:text-4xl font-heading font-extrabold text-[#22C55E]">
                    + {formatBrl(additionalEarnings)}
                  </div>
                  <div className="text-xs text-slate-400">
                    Ganho extra acumulado ao antecipar sua aprovação em ~{monthsSaved} meses
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex justify-around text-xs">
                  <div>
                    <span className="block font-extrabold text-white text-base">{monthsSaved} Meses</span>
                    <span className="text-slate-400">Economizados</span>
                  </div>
                  <div className="border-r border-slate-800" />
                  <div>
                    <span className="block font-extrabold text-white text-base">{hoursSavedFromPdf}h</span>
                    <span className="text-slate-400">Sem PDFs Inúteis</span>
                  </div>
                </div>

              </div>

              <button
                onClick={onOpenCheckout}
                className="w-full bg-[#22C55E] hover:bg-[#16A34A] text-[#0A192F] font-heading font-bold text-sm py-3.5 px-6 rounded-xl shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Garantir Vaga e Economizar Anos de Estudo</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
