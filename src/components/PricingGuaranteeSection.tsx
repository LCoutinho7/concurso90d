import React, { useState, useEffect } from 'react';
import { Shield, Check, Zap, Sparkles, Gift, Lock, Clock, ArrowRight } from 'lucide-react';

interface PricingGuaranteeSectionProps {
  onOpenCheckout: () => void;
}

export const PricingGuaranteeSection: React.FC<PricingGuaranteeSectionProps> = ({ onOpenCheckout }) => {
  // 15 minute urgency countdown timer
  const [timeLeft, setTimeLeft] = useState({ minutes: 14, seconds: 52 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { minutes: prev.minutes - 1, seconds: 59 };
        }
        return { minutes: 14, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="oferta" className="py-20 bg-[#0A192F] text-white relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#22C55E]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Countdown Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 border border-amber-500/40 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Clock className="w-4 h-4 animate-spin text-amber-400" />
            <span>Oferta por Tempo Limitado: Expirando em {String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}</span>
          </div>

          <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight">
            Invista no Método Que Vai Mudar Seu Destino Financeiro
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Tenha acesso completo à plataforma Concurso90D, cronograma inteligente, banco de questões e todos os bônus por menos de R$ 1,00 por dia.
          </p>
        </div>

        {/* Pricing Card */}
        <div className="mt-12 bg-slate-900 border-2 border-[#22C55E] rounded-3xl p-6 sm:p-10 shadow-2xl max-w-3xl mx-auto relative">
          
          {/* Top Ribon Badge */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#22C55E] text-[#0A192F] font-heading font-extrabold text-xs px-6 py-1.5 rounded-full uppercase tracking-wider shadow-md">
            Desconto de 70% Aplicado
          </div>

          <div className="text-center space-y-6 pt-2">
            
            <div className="space-y-2">
              <span className="text-slate-400 text-sm line-through">De R$ 997,00</span>
              <div className="flex items-center justify-center gap-1">
                <span className="text-xs text-slate-300 font-semibold">12x de</span>
                <span className="text-4xl sm:text-6xl font-heading font-black text-[#22C55E]">R$ 29,70</span>
              </div>
              <p className="text-xs text-slate-300 font-medium">
                Ou apenas <strong className="text-white">R$ 297,00 à vista</strong> no Pix (Acesso Imediato)
              </p>
            </div>

            {/* Included Features List */}
            <div className="bg-slate-950/80 p-6 rounded-2xl border border-slate-800 text-left space-y-3 text-sm">
              <div className="text-xs font-heading font-bold text-emerald-400 uppercase tracking-wider mb-2">
                O Que Está Incluído na Sua Matrícula:
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-200">
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#22C55E] shrink-0" />
                  <span>Acesso Vitalício aos 5 Módulos</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#22C55E] shrink-0" />
                  <span>Gerador de Cronograma 90D</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#22C55E] shrink-0" />
                  <span>Sistema de Repetição Espaçada</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#22C55E] shrink-0" />
                  <span>Plataforma de Simulados Inéditos</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#22C55E] shrink-0" />
                  <span>Suporte Tira-Dúvidas com Mentores</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#22C55E] shrink-0" />
                  <span>Atualizações Pós-Edital Sem Custo</span>
                </div>
              </div>
            </div>

            {/* Exclusive Bonuses Box */}
            <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700 text-left space-y-3">
              <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-xs uppercase tracking-wider">
                <Gift className="w-4 h-4" />
                <span>+ 3 Bônus Exclusivos Liberados Hoje:</span>
              </div>

              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex items-center justify-between bg-slate-900 p-2.5 rounded-lg border border-slate-700">
                  <span><strong>Bônus 1:</strong> Banco com 50.000+ Questões Comentadas</span>
                  <span className="text-emerald-400 font-bold">Grátis</span>
                </div>
                <div className="flex items-center justify-between bg-slate-900 p-2.5 rounded-lg border border-slate-700">
                  <span><strong>Bônus 2:</strong> Guia Definitivo de Redação Nota Máxima</span>
                  <span className="text-emerald-400 font-bold">Grátis</span>
                </div>
                <div className="flex items-center justify-between bg-slate-900 p-2.5 rounded-lg border border-slate-700">
                  <span><strong>Bônus 3:</strong> Acesso à Comunidade VIP Concurseiros 90D</span>
                  <span className="text-emerald-400 font-bold">Grátis</span>
                </div>
              </div>
            </div>

            {/* Main Action Button */}
            <button
              onClick={onOpenCheckout}
              className="w-full bg-[#22C55E] hover:bg-[#16A34A] text-[#0A192F] font-heading font-black text-lg sm:text-xl py-4 px-8 rounded-2xl shadow-xl shadow-[#22C55E]/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 cursor-pointer group"
            >
              <span>QUERO MINHA VAGA AGORA</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>

            <div className="flex items-center justify-center gap-4 text-xs text-slate-400 pt-1">
              <span className="flex items-center gap-1">
                <Lock className="w-3.5 h-3.5 text-emerald-400" />
                Pagamento 100% Seguro
              </span>
              <span>•</span>
              <span className="text-emerald-400 font-semibold">Liberador Imediato via Pix</span>
            </div>

          </div>

        </div>

        {/* 7-DAY GUARANTEE SEAL BOX */}
        <div className="mt-16 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-[#22C55E] flex items-center justify-center shrink-0">
            <Shield className="w-10 h-10 text-[#22C55E]" />
          </div>

          <div className="space-y-2 text-center sm:text-left">
            <h3 className="font-heading font-bold text-xl text-white">
              Garantia Incondicional de 7 Dias: Risco Zero
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Você tem 7 dias inteiros para testar o método, navegar pela plataforma e aplicar o cronograma. Se não ficar 100% satisfeito, basta um único e-mail e devolvemos cada centavo do seu dinheiro.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
