import React, { useState, useEffect } from 'react';
import { PRACTICE_QUESTIONS, CONTEST_TARGETS } from '../data/mockData';
import {
  BookOpen,
  Calendar,
  CheckCircle,
  Play,
  Pause,
  RotateCcw,
  Award,
  Zap,
  BarChart,
  Brain,
  FileText,
  Target,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  XCircle,
  Clock
} from 'lucide-react';

interface StudentPlatformDemoProps {
  onBackToLanding: () => void;
}

export const StudentPlatformDemo: React.FC<StudentPlatformDemoProps> = ({ onBackToLanding }) => {
  const [activeTab, setActiveTab] = useState<'hoje' | 'questoes' | 'metricas' | 'flashcards'>('hoje');

  // Study Timer state
  const [timerSeconds, setTimerSeconds] = useState(50 * 60); // 50 min active block
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => setTimerSeconds((prev) => prev - 1), 1000);
    } else if (timerSeconds === 0) {
      setIsTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Question practice state
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [answeredCorrectly, setAnsweredCorrectly] = useState<boolean | null>(null);

  const currentQ = PRACTICE_QUESTIONS[currentQuestionIdx];

  const handleAnswer = (optionIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    const isCorrect = optionIdx === currentQ.correctOptionIndex;
    setAnsweredCorrectly(isCorrect);
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setShowExplanation(false);
    setAnsweredCorrectly(null);
    setCurrentQuestionIdx((prev) => (prev + 1) % PRACTICE_QUESTIONS.length);
  };

  // Flashcards state
  const [flashcardFlipped, setFlashcardFlipped] = useState(false);

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#1e293b] pt-20 pb-16">
      
      {/* Top Banner Bar */}
      <div className="bg-[#0A192F] text-white py-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToLanding}
              className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar para o Site</span>
            </button>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading font-extrabold text-base text-white">Área do Aluno Concurso90D</span>
                <span className="bg-[#22C55E] text-[#0A192F] text-[10px] font-extrabold px-2 py-0.5 rounded uppercase">
                  Ativo
                </span>
              </div>
              <span className="text-xs text-slate-400">Plano Estratégico Alvo: Polícia Federal / TJ-SP</span>
            </div>
          </div>

          {/* Quick Metrics Header */}
          <div className="flex items-center gap-4 text-xs">
            <div className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
              <span className="text-slate-400 block text-[10px]">Sequência Ativa</span>
              <span className="font-bold text-emerald-400">🔥 18 Dias Seguidos</span>
            </div>

            <div className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
              <span className="text-slate-400 block text-[10px]">Progresso do Edital</span>
              <span className="font-bold text-white">42% Concluído</span>
            </div>
          </div>

        </div>
      </div>

      {/* Main Portal Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-300 space-x-2 sm:space-x-4 mb-8 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveTab('hoje')}
            className={`py-3 px-4 text-xs sm:text-sm font-heading font-bold border-b-2 transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
              activeTab === 'hoje'
                ? 'border-[#22C55E] text-[#0A192F]'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>1. Ciclo de Estudo de Hoje</span>
          </button>

          <button
            onClick={() => setActiveTab('questoes')}
            className={`py-3 px-4 text-xs sm:text-sm font-heading font-bold border-b-2 transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
              activeTab === 'questoes'
                ? 'border-[#22C55E] text-[#0A192F]'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <Target className="w-4 h-4" />
            <span>2. Banco de Questões Táticas</span>
          </button>

          <button
            onClick={() => setActiveTab('flashcards')}
            className={`py-3 px-4 text-xs sm:text-sm font-heading font-bold border-b-2 transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
              activeTab === 'flashcards'
                ? 'border-[#22C55E] text-[#0A192F]'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <Brain className="w-4 h-4" />
            <span>3. Flashcards de Repetição Espaçada</span>
          </button>

          <button
            onClick={() => setActiveTab('metricas')}
            className={`py-3 px-4 text-xs sm:text-sm font-heading font-bold border-b-2 transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
              activeTab === 'metricas'
                ? 'border-[#22C55E] text-[#0A192F]'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <BarChart className="w-4 h-4" />
            <span>4. Painel de Desempenho</span>
          </button>
        </div>

        {/* TAB 1: HOJE (TODAY'S STUDY BLOCK + TIMER) */}
        {activeTab === 'hoje' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left: Study Block Timer Card */}
            <div className="lg:col-span-5 bg-white rounded-2xl p-6 shadow-md border border-slate-200 space-y-6">
              
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded uppercase">
                    Bloco Ativo do Dia 19/90
                  </span>
                  <h3 className="font-heading font-bold text-lg text-[#0A192F] mt-1">
                    Direito Constitucional & RLM
                  </h3>
                </div>
                <Clock className="w-5 h-5 text-slate-400" />
              </div>

              {/* Timer Display */}
              <div className="bg-[#0A192F] text-white p-6 rounded-2xl text-center space-y-4 shadow-inner">
                <span className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
                  Cronômetro de Foco Ininterrupto (50 min)
                </span>
                
                <div className="text-5xl font-mono font-black text-white tracking-wider">
                  {formatTime(timerSeconds)}
                </div>

                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    onClick={() => setIsTimerRunning(!isTimerRunning)}
                    className="px-6 py-2.5 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-[#0A192F] font-heading font-bold text-sm flex items-center gap-2 cursor-pointer"
                  >
                    {isTimerRunning ? (
                      <>
                        <Pause className="w-4 h-4" />
                        Pausar
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" />
                        Iniciar Bloco
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => {
                      setIsTimerRunning(false);
                      setTimerSeconds(50 * 60);
                    }}
                    className="p-2.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Task Checklist */}
              <div className="space-y-3">
                <div className="text-xs font-heading font-bold uppercase tracking-wider text-slate-700">
                  Tarefas Programadas para Hoje:
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-3 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 font-medium">
                    <CheckCircle className="w-4 h-4 text-[#22C55E] shrink-0" />
                    <span className="line-through">Revisão de Flashcards de Direito Penal (15 min)</span>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium">
                    <div className="w-4 h-4 rounded-full border-2 border-slate-300 shrink-0" />
                    <span>Estudo Ativo: Artigos 5º a 12 da CF/88 + Lei Seca (50 min)</span>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium">
                    <div className="w-4 h-4 rounded-full border-2 border-slate-300 shrink-0" />
                    <span>Resolver 20 Questões da banca Cebraspe/Vunesp</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right: Summary Roadmap Overview */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 space-y-4">
                <h3 className="font-heading font-bold text-lg text-[#0A192F] flex items-center justify-between">
                  <span>Visão Geral do Seu Cronograma de 90 Dias</span>
                  <span className="text-xs font-normal text-slate-500">Semana 3 / 12</span>
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-slate-500 block">Aulas Assistidas</span>
                    <strong className="text-base text-[#0A192F] font-extrabold">18 / 37</strong>
                  </div>
                  <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200">
                    <span className="text-emerald-800 block">Questões Feitas</span>
                    <strong className="text-base text-[#006e2f] font-extrabold">482</strong>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-slate-500 block">Média de Acertos</span>
                    <strong className="text-base text-[#0A192F] font-extrabold">84.2%</strong>
                  </div>
                  <div className="bg-amber-50 p-3 rounded-xl border border-amber-200">
                    <span className="text-amber-900 block">Flashcards Lidos</span>
                    <strong className="text-base text-amber-800 font-extrabold">320</strong>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <div className="text-xs font-heading font-bold text-slate-700 uppercase">
                    Próximas Disciplinas no Ciclo:
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200">
                      <div>
                        <strong className="text-[#0A192F] block">Português - Crase e Regência Verbal</strong>
                        <span className="text-slate-500">Previsto para Amanhã • 1h 30min</span>
                      </div>
                      <span className="bg-slate-200 text-slate-700 px-2.5 py-1 rounded-md font-bold text-[10px]">
                        Pendente
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200">
                      <div>
                        <strong className="text-[#0A192F] block">Raciocínio Lógico - Tabela Verdade</strong>
                        <span className="text-slate-500">Previsto para Quinta-feira • 1h</span>
                      </div>
                      <span className="bg-slate-200 text-slate-700 px-2.5 py-1 rounded-md font-bold text-[10px]">
                        Pendente
                      </span>
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* TAB 2: PRACTICE QUESTIONS */}
        {activeTab === 'questoes' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-md border border-slate-200 max-w-4xl mx-auto space-y-6">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full uppercase">
                  {currentQ.contest} • {currentQ.subject}
                </span>
                <h3 className="font-heading font-bold text-lg text-[#0A192F] mt-2">
                  Questão {currentQuestionIdx + 1} de {PRACTICE_QUESTIONS.length}
                </h3>
              </div>
              <span className="text-xs text-slate-500 font-mono">ID: #{currentQ.id}</span>
            </div>

            {/* Question Text */}
            <p className="text-slate-800 text-sm sm:text-base leading-relaxed font-medium">
              {currentQ.questionText}
            </p>

            {/* Options */}
            <div className="space-y-3">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQ.correctOptionIndex;

                let btnStyle = 'border-slate-200 hover:border-slate-300 bg-slate-50 text-slate-800';

                if (selectedOption !== null) {
                  if (isCorrect) {
                    btnStyle = 'border-[#22C55E] bg-emerald-50 text-emerald-950 font-semibold ring-2 ring-[#22C55E]/40';
                  } else if (isSelected && !isCorrect) {
                    btnStyle = 'border-red-500 bg-red-50 text-red-950 font-semibold';
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(idx)}
                    disabled={selectedOption !== null}
                    className={`w-full text-left p-4 rounded-xl border text-xs sm:text-sm transition-all flex items-start justify-between cursor-pointer ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {selectedOption !== null && isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-[#22C55E] shrink-0 ml-2" />
                    )}
                    {selectedOption !== null && isSelected && !isCorrect && (
                      <XCircle className="w-5 h-5 text-red-500 shrink-0 ml-2" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation Box */}
            {showExplanation && (
              <div className="bg-slate-900 text-white p-5 rounded-2xl space-y-3 animate-fade-in border border-slate-800">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase">
                  <Sparkles className="w-4 h-4" />
                  <span>Gabarito Comentado Concurso90D:</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {currentQ.explanation}
                </p>
                <div className="pt-2 text-right">
                  <button
                    onClick={handleNextQuestion}
                    className="px-5 py-2.5 bg-[#22C55E] text-[#0A192F] font-heading font-bold text-xs rounded-xl hover:bg-[#16A34A] transition-colors"
                  >
                    Próxima Questão
                  </button>
                </div>
              </div>
            )}

          </div>
        )}

        {/* TAB 3: FLASHCARDS */}
        {activeTab === 'flashcards' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-md border border-slate-200 max-w-2xl mx-auto space-y-6 text-center">
            
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase">
              Repetição Espaçada • Algoritmo Anki Integrado
            </span>

            <div
              onClick={() => setFlashcardFlipped(!flashcardFlipped)}
              className="min-h-[220px] bg-[#0A192F] text-white p-8 rounded-2xl border-2 border-emerald-500/40 flex flex-col items-center justify-center space-y-4 cursor-pointer hover:scale-[1.01] transition-all shadow-xl relative"
            >
              <span className="text-[10px] uppercase tracking-widest text-emerald-400 font-semibold absolute top-4 left-4">
                {flashcardFlipped ? 'Resposta (Verso)' : 'Pergunta (Frente) • Clique para virar'}
              </span>

              {!flashcardFlipped ? (
                <h4 className="font-heading font-bold text-lg sm:text-xl text-white">
                  Qual a exceção à regra de inviolabilidade do domicílio no período noturno sem consentimento do morador?
                </h4>
              ) : (
                <div className="space-y-2 text-emerald-300">
                  <p className="font-heading font-extrabold text-base sm:text-lg text-white">
                    Apenas em caso de flagrante delito ou desastre, ou para prestar socorro.
                  </p>
                  <p className="text-xs text-slate-400 italic">
                    (Art. 5º, XI, CF/88) - Determinação judicial é válida apenas durante o dia!
                  </p>
                </div>
              )}
            </div>

            <div className="flex justify-center gap-3">
              <button
                onClick={() => setFlashcardFlipped(false)}
                className="px-4 py-2 bg-red-100 text-red-800 font-bold text-xs rounded-lg hover:bg-red-200"
              >
                Errei (Rever Hoje)
              </button>
              <button
                onClick={() => setFlashcardFlipped(false)}
                className="px-4 py-2 bg-emerald-100 text-emerald-800 font-bold text-xs rounded-lg hover:bg-emerald-200"
              >
                Acertei (Rever em 3 dias)
              </button>
            </div>

          </div>
        )}

        {/* TAB 4: PERFORMANCE METRICS */}
        {activeTab === 'metricas' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-md border border-slate-200 max-w-4xl mx-auto space-y-6">
            <h3 className="font-heading font-bold text-xl text-[#0A192F]">
              Evolução da Sua Retenção de Conteúdo
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <span className="text-xs text-slate-500 block">Rendimento Geral</span>
                <span className="text-2xl font-extrabold text-[#22C55E]">84.2%</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <span className="text-xs text-slate-500 block">Tempo Total de Estudo</span>
                <span className="text-2xl font-extrabold text-[#0A192F]">64.5 Horas</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <span className="text-xs text-slate-500 block">Posição Estimada na Turma</span>
                <span className="text-2xl font-extrabold text-amber-600">Top 3%</span>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl text-xs text-emerald-900 space-y-1">
              <span className="font-bold block">💡 Análise do Algoritmo Concurso90D:</span>
              <p>
                Sua maior taxa de acertos está em <strong>Direito Administrativo (91%)</strong>. Recomendamos aumentar a frequência de exercícios em <strong>Raciocínio Lógico (72%)</strong> nas próximas 48 horas.
              </p>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
