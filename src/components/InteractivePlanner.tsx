import React, { useState } from 'react';
import { CONTEST_TARGETS } from '../data/mockData';
import { ContestTarget } from '../types';
import { Calendar, Clock, BookOpen, CheckCircle, BarChart3, Zap, ArrowRight, Download } from 'lucide-react';

interface InteractivePlannerProps {
  onOpenCheckout: () => void;
}

export const InteractivePlanner: React.FC<InteractivePlannerProps> = ({ onOpenCheckout }) => {
  const [selectedContest, setSelectedContest] = useState<ContestTarget>(CONTEST_TARGETS[0]);
  const [hoursPerDay, setHoursPerDay] = useState<number>(4);
  const [activeTab, setActiveTab] = useState<'visão' | 'semanal' | 'materias'>('visão');

  // Calculations based on selections
  const totalDays = 90;
  const totalHoursAvailable = hoursPerDay * totalDays;
  const estimatedFlashcards = hoursPerDay * 320;
  const estimatedQuestions = hoursPerDay * 480;

  return (
    <section id="cronograma" className="py-20 bg-[#F1F5F9] text-[#1e293b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block px-3 py-1 bg-[#0A192F] text-white text-xs font-heading font-bold rounded-full uppercase tracking-wider">
            Simulador de Cronograma Inteligente
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight">
            Monte Seu Plano de 90 Dias Personalizado
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Selecione seu concurso alvo e disponibilidade diária para ver como o algoritmo distribui as matérias de forma otimizada.
          </p>
        </div>

        {/* Interactive Controls Card */}
        <div className="mt-12 bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-200 max-w-5xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Controls */}
            <div className="lg:col-span-5 space-y-6 border-b lg:border-b-0 lg:border-r border-slate-200 lg:pr-8 pb-6 lg:pb-0">
              
              {/* Contest Selector */}
              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-slate-700 mb-2">
                  1. Escolha seu Concurso Alvo:
                </label>
                <div className="space-y-2">
                  {CONTEST_TARGETS.map((contest) => (
                    <button
                      key={contest.id}
                      onClick={() => setSelectedContest(contest)}
                      className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition-all flex items-center justify-between cursor-pointer ${
                        selectedContest.id === contest.id
                          ? 'border-[#22C55E] bg-emerald-50/80 font-bold text-[#0A192F] shadow-sm'
                          : 'border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <BookOpen className={`w-4 h-4 ${selectedContest.id === contest.id ? 'text-[#22C55E]' : 'text-slate-400'}`} />
                        <span>{contest.name}</span>
                      </div>
                      <span className="text-[10px] font-semibold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                        {contest.salary}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Hours Per Day Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-heading font-bold uppercase tracking-wider text-slate-700">
                    2. Horas Disponíveis por Dia:
                  </label>
                  <span className="text-sm font-extrabold text-[#22C55E] bg-[#0A192F] px-3 py-1 rounded-full">
                    {hoursPerDay} Horas/dia
                  </span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="8"
                  step="0.5"
                  value={hoursPerDay}
                  onChange={(e) => setHoursPerDay(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#22C55E]"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>2h (Trabalho em tempo integral)</span>
                  <span>5h</span>
                  <span>8h (Dedicação exclusiva)</span>
                </div>
              </div>

              {/* Highlight summary badge */}
              <div className="bg-[#0A192F] text-white p-4 rounded-xl space-y-2 text-xs">
                <div className="flex items-center gap-2 text-emerald-400 font-bold">
                  <Zap className="w-4 h-4" />
                  <span>Carga Total Calculada: {totalHoursAvailable} Horas</span>
                </div>
                <p className="text-slate-300">
                  Ideal para dominar os {selectedContest.subjects.length} blocos de disciplinas do edital {selectedContest.organ}.
                </p>
              </div>

            </div>

            {/* Right Generated Schedule Preview */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Header metrics */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <div className="text-xs font-semibold text-slate-500">Dias Totais</div>
                  <div className="text-xl font-heading font-extrabold text-[#0A192F]">90 Dias</div>
                </div>
                <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200">
                  <div className="text-xs font-semibold text-emerald-800">Questões Resolvidas</div>
                  <div className="text-xl font-heading font-extrabold text-[#006e2f]">~{estimatedQuestions}</div>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <div className="text-xs font-semibold text-slate-500">Flashcards Ativos</div>
                  <div className="text-xl font-heading font-extrabold text-[#0A192F]">~{estimatedFlashcards}</div>
                </div>
              </div>

              {/* Subject Breakdown Pills */}
              <div>
                <h4 className="text-xs font-heading font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center justify-between">
                  <span>Distribuição Tática de Disciplinas:</span>
                  <span className="text-emerald-600 text-[11px] font-semibold">{selectedContest.organ}</span>
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {selectedContest.subjects.map((sub, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-800 flex items-center justify-between"
                    >
                      <span className="truncate">{sub}</span>
                      <span className="text-[10px] font-bold text-emerald-600 bg-white px-2 py-0.5 rounded border border-slate-200">
                        {Math.round(100 / selectedContest.subjects.length)}% do tempo
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3-Step Milestone Preview */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                <div className="text-xs font-heading font-bold text-[#0A192F] uppercase tracking-wider">
                  Marcos do seu Cronograma de 90 Dias:
                </div>
                
                <div className="space-y-2 text-xs">
                  <div className="flex items-start gap-2.5 bg-white p-2.5 rounded-lg border border-slate-200">
                    <span className="bg-[#0A192F] text-white font-bold text-[10px] px-2 py-0.5 rounded shrink-0">
                      Dia 01 - 30
                    </span>
                    <span className="text-slate-700">
                      Construção da base com 80% do tempo em lei seca e resolução comentada dos {selectedContest.subjects[0]} e {selectedContest.subjects[1]}.
                    </span>
                  </div>

                  <div className="flex items-start gap-2.5 bg-white p-2.5 rounded-lg border border-slate-200">
                    <span className="bg-[#22C55E] text-[#0A192F] font-bold text-[10px] px-2 py-0.5 rounded shrink-0">
                      Dia 31 - 60
                    </span>
                    <span className="text-slate-700">
                      Entrada no ciclo intensivo de flashcards diários e simulados parciais para eliminação de pontos cegos.
                    </span>
                  </div>

                  <div className="flex items-start gap-2.5 bg-white p-2.5 rounded-lg border border-slate-200">
                    <span className="bg-amber-400 text-[#0A192F] font-bold text-[10px] px-2 py-0.5 rounded shrink-0">
                      Dia 61 - 90
                    </span>
                    <span className="text-slate-700">
                      Ajuste fino de velocidade, revisão do Caderno de Erros e 4 simulados inéditos cronometrados.
                    </span>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <button
                onClick={onOpenCheckout}
                className="w-full bg-[#22C55E] hover:bg-[#16A34A] text-[#0A192F] font-heading font-bold text-sm py-3.5 px-6 rounded-xl shadow-lg hover:scale-[1.01] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Baixar o Cronograma Completo em PDF + Planilha Inteligente</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
