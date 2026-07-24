import React from 'react';
import { Shield, CheckCircle2, Award, Landmark, Building2, Scale, GraduationCap } from 'lucide-react';

export const CredibilityBar: React.FC = () => {
  const organs = [
    { name: 'Polícia Federal', code: 'PF', category: 'Carreira Policial', icon: Shield },
    { name: 'Tribunal de Justiça', code: 'TJ', category: 'Tribunais', icon: Scale },
    { name: 'Receita Federal', code: 'RFB', category: 'Carreira Fiscal', icon: Landmark },
    { name: 'INSS', code: 'INSS', category: 'Previdenciário', icon: Building2 },
    { name: 'Polícia Rodoviária', code: 'PRF', category: 'Carreira Policial', icon: Shield },
    { name: 'Banco do Brasil', code: 'BB', category: 'Bancário', icon: Award },
    { name: 'Caixa Econômica', code: 'CEF', category: 'Bancário', icon: Building2 },
    { name: 'Defensoria Pública', code: 'DPE', category: 'Jurídico', icon: Scale },
    { name: 'Polícia Civil', code: 'PC', category: 'Carreira Policial', icon: Shield },
    { name: 'Ministério Público', code: 'MP', category: 'Jurídico', icon: GraduationCap },
    { name: 'SEFAZ / Fiscal', code: 'SEFAZ', category: 'Carreira Fiscal', icon: Landmark },
  ];

  // Duplicate array for continuous seamless infinite loop
  const duplicatedOrgans = [...organs, ...organs];

  return (
    <section className="bg-[#0f2342] border-y border-slate-800/80 py-5 text-slate-300 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Centered Section Header */}
        <div className="text-center mb-4">
          <div className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-950/40 px-4 py-1.5 rounded-full border border-emerald-500/20 shadow-sm">
            <Shield className="w-4 h-4 text-[#22C55E]" />
            <span>Alunos Aprovados nos Principais Editais do País:</span>
          </div>
        </div>

      </div>

      {/* Infinite Swiper Slider Container */}
      <div className="relative w-full overflow-hidden py-1">
        {/* Left & Right Gradient Shadows for Seamless Fade Effect */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#0f2342] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#0f2342] to-transparent z-10 pointer-events-none" />

        {/* Marquee Track Moving to the Right */}
        <div className="animate-marquee-right flex gap-3 sm:gap-4 items-center">
          {duplicatedOrgans.map((organ, idx) => {
            const IconComponent = organ.icon;
            return (
              <div
                key={`${organ.code}-${idx}`}
                className="flex items-center gap-2.5 bg-slate-800/80 hover:bg-slate-800 px-4 py-2 rounded-xl border border-slate-700/60 hover:border-emerald-500/40 transition-all duration-300 shadow-sm shrink-0 cursor-default group"
              >
                <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-[#22C55E] group-hover:scale-110 transition-transform">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5">
                    <span className="font-heading font-bold text-xs sm:text-sm text-slate-100 group-hover:text-white transition-colors whitespace-nowrap">
                      {organ.name}
                    </span>
                    <span className="text-[10px] font-extrabold text-[#22C55E] bg-emerald-500/10 px-1.5 py-0.2 rounded border border-emerald-500/20 uppercase">
                      {organ.code}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">
                    {organ.category}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

