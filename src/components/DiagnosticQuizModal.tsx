import React, { useState } from 'react';
import { X, CheckCircle2, Sparkles, Brain, ArrowRight, RefreshCw, Trophy } from 'lucide-react';

interface DiagnosticQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCheckout: () => void;
}

export const DiagnosticQuizModal: React.FC<DiagnosticQuizModalProps> = ({
  isOpen,
  onClose,
  onOpenCheckout
}) => {
  const [step, setStep] = useState<number>(1);
  const [answers, setAnswers] = useState<{
    hours?: string;
    difficulty?: string;
    target?: string;
    scoreRange?: string;
  }>({});

  if (!isOpen) return null;

  const handleSelect = (key: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    if (step < 4) {
      setStep(step + 1);
    } else {
      setStep(5); // Show results
    }
  };

  const resetQuiz = () => {
    setStep(1);
    setAnswers({});
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#0A192F] border border-slate-700 rounded-3xl max-w-2xl w-full p-6 sm:p-8 text-white relative shadow-2xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#22C55E] text-[#0A192F] flex items-center justify-center font-bold">
            <Brain className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-xl text-white">
              Diagnóstico do Concurseiro 90D
            </h3>
            <p className="text-xs text-slate-400">
              Passo {Math.min(step, 4)} de 4 • Descubra seu Índice de Eficiência de Estudo
            </p>
          </div>
        </div>

        {/* Step Progress Bar */}
        <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mb-8">
          <div
            className="bg-[#22C55E] h-full transition-all duration-300"
            style={{ width: `${(Math.min(step, 4) / 4) * 100}%` }}
          />
        </div>

        {/* Step 1 */}
        {step === 1 && (
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-lg text-emerald-400">
              1. Quanto tempo por dia você tem para se dedicar aos estudos?
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                'Menos de 2 horas (Trabalho pesado/Família)',
                '2 a 4 horas por dia (Rotina equilibrada)',
                '4 a 6 horas por dia (Foco intensivo)',
                'Mais de 6 horas por dia (Dedicação exclusiva)'
              ].map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleSelect('hours', opt)}
                  className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 hover:border-emerald-500 text-left text-sm text-slate-200 hover:bg-slate-800 transition-all cursor-pointer font-medium"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-lg text-emerald-400">
              2. Qual é a sua maior dificuldade nos estudos atualmente?
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                'Esqueço o que estudei poucos dias depois',
                'PDFs gigantescos e videoaulas arrastadas',
                'Não sei como organizar meu cronograma',
                'Erro pegadinhas bobas por ansiedade na prova'
              ].map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleSelect('difficulty', opt)}
                  className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 hover:border-emerald-500 text-left text-sm text-slate-200 hover:bg-slate-800 transition-all cursor-pointer font-medium"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-lg text-emerald-400">
              3. Para qual área de concurso público você pretende focar?
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                'Carreiras Policiais (PF, PRF, PC)',
                'Carreiras Tribunais (TJ, TRT, TRF)',
                'Carreiras Administrativas (INSS, Correios, Pref.)',
                'Carreiras Fiscais & Bancárias (Receita, BB, Caixa)'
              ].map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleSelect('target', opt)}
                  className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 hover:border-emerald-500 text-left text-sm text-slate-200 hover:bg-slate-800 transition-all cursor-pointer font-medium"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 4 */}
        {step === 4 && (
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-lg text-emerald-400">
              4. Qual sua porcentagem média de acertos nos simulados/questões?
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                'Abaixo de 50% (Ainda travado na teoria)',
                'Entre 50% e 70% (Pontuação estagnada)',
                'Entre 70% e 80% (Quase no ponto de aprovação)',
                'Ainda não comecei a resolver questões'
              ].map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleSelect('scoreRange', opt)}
                  className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 hover:border-emerald-500 text-left text-sm text-slate-200 hover:bg-slate-800 transition-all cursor-pointer font-medium"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 5: RESULTS */}
        {step === 5 && (
          <div className="space-y-6 text-center animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-[#22C55E] flex items-center justify-center mx-auto text-[#22C55E]">
              <Trophy className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                Diagnóstico Concluído
              </span>
              <h4 className="font-heading font-extrabold text-2xl text-white">
                Seu Potencial de Crescimento com o Concurso90D: <span className="text-[#22C55E]">+35% na Nota</span>
              </h4>
              <p className="text-slate-300 text-sm max-w-lg mx-auto">
                Identificamos que seu perfil ({answers.hours}) precisa de uma transição urgente da leitura passiva para o ciclo de <strong>Estudo Ativo com Repetição Espaçada</strong>.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl text-xs text-left space-y-2">
              <div className="font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
                <span>Recomendação Tática Personalizada:</span>
              </div>
              <ul className="list-disc list-inside text-slate-300 space-y-1">
                <li>Ativação imediata do Cronograma de 90 Dias focado em {answers.target || 'seu concurso'}</li>
                <li>Sessões diárias de 50 minutos com ciclo de flashcards automatizados</li>
                <li>Eliminação do vício de videoaulas teóricas passivas</li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  onClose();
                  onOpenCheckout();
                }}
                className="flex-1 bg-[#22C55E] hover:bg-[#16A34A] text-[#0A192F] font-heading font-bold text-sm py-3.5 px-6 rounded-xl shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Aplicar o Plano de 90D com 70% Off</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={resetQuiz}
                className="px-4 py-3.5 bg-slate-800 text-slate-300 hover:text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Refazer
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
