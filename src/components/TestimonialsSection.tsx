import React from 'react';
import { TESTIMONIALS } from '../data/mockData';
import { Star, CheckCircle, Trophy, Quote } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="depoimentos" className="py-20 bg-[#fbf9fb] text-[#1e293b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block px-3 py-1 bg-emerald-100 text-[#006e2f] text-xs font-heading font-bold rounded-full uppercase tracking-wider">
            Histórias Reais de Sucesso
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#0A192F] tracking-tight">
            Eles Pararam de Estudar Errado e Foram Aprovados
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Veja como alunos comuns saíram da estagnação dos simulados e conquistaram a estabilidade do cargo público em 90 dias.
          </p>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testi) => (
            <div
              key={testi.id}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-md hover:shadow-xl transition-all flex flex-col justify-between space-y-6 relative"
            >
              
              {/* Top Quote Icon */}
              <Quote className="w-8 h-8 text-emerald-200 absolute top-6 right-6 pointer-events-none" />

              {/* Quote text */}
              <div className="space-y-4 relative z-10">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-slate-700 text-sm leading-relaxed italic">
                  "{testi.quote}"
                </p>
              </div>

              {/* Student Footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center gap-4">
                <img
                  src={testi.avatarUrl}
                  alt={testi.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#22C55E] shrink-0"
                />

                <div className="space-y-0.5 text-xs">
                  <div className="font-heading font-bold text-[#0A192F] text-sm flex items-center gap-1.5">
                    <span>{testi.name}</span>
                    <CheckCircle className="w-3.5 h-3.5 text-[#22C55E]" />
                  </div>
                  <div className="font-semibold text-emerald-700">{testi.placedRank}</div>
                  <div className="text-slate-500">{testi.contest}</div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
