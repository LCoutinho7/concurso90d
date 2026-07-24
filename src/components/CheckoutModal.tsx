import React, { useState } from 'react';
import { X, Lock, ShieldCheck, Check, Sparkles, CreditCard, QrCode, ArrowRight, CheckCircle2, Clock, AlertCircle, Code2 } from 'lucide-react';
import { Logo90 } from './Logo90';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessAccessDemo: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  onSuccessAccessDemo
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card'>('pix');
  const [couponCode, setCouponCode] = useState('PRIMEIRAAPROVACAO');
  const [couponApplied, setCouponApplied] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    cpf: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: ''
  });

  // Dynamic CPF formatting: 000.000.000-00
  const formatCPF = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 11);
    return digits
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  };

  // Dynamic Phone formatting: (00) 00000-0000 or (00) 0000-0000
  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 2) {
      return digits.length > 0 ? `(${digits}` : '';
    }
    if (digits.length <= 6) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    }
    if (digits.length <= 10) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    }
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
  };

  // Dynamic Credit Card Number formatting: 0000 0000 0000 0000
  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  // Dynamic Expiry formatting: MM/YY
  const formatCardExpiry = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) {
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    return digits;
  };

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-white text-[#1e293b] rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl overflow-hidden border border-slate-200">
        
        {/* Top Accent Header */}
        <div className="bg-[#0A192F] text-white -mx-6 -mt-6 p-6 sm:-mx-8 sm:-mt-8 sm:p-8 mb-6 border-b border-slate-800 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <Logo90 className="h-9 w-auto text-white" />
            <div>
              <h3 className="font-heading font-bold text-xl text-white">
                Inscrição Concurso90D • Turma 2026
              </h3>
              <p className="text-xs text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
                <Lock className="w-3 h-3" /> Ambientes de Pagamento 100% Criptografado
              </p>
            </div>
          </div>
        </div>

        {!isSuccess ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Price Summary Strip */}
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-500 block uppercase">Plano Acesso Vitalício + Bônus</span>
                <span className="text-[#0A192F] font-heading font-black text-lg">Método Concurso90D</span>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-400 line-through block">R$ 997,00</span>
                <span className="text-[#006e2f] font-heading font-extrabold text-2xl">R$ 297,00</span>
              </div>
            </div>

            {/* Personal Details */}
            <div className="space-y-3">
              <label className="block text-xs font-heading font-bold text-[#0A192F] uppercase tracking-wider">
                1. Dados Pessoais do Aluno:
              </label>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Seu Nome Completo"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#22C55E] focus:ring-1 focus:ring-[#22C55E]"
                />
                <input
                  type="email"
                  required
                  placeholder="Seu Melhor E-mail (Acesso Enviado)"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#22C55E] focus:ring-1 focus:ring-[#22C55E]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="WhatsApp / Telefone (00) 00000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: formatPhone(e.target.value) })}
                  maxLength={15}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#22C55E] focus:ring-1 focus:ring-[#22C55E]"
                />
                <input
                  type="text"
                  required
                  placeholder="CPF (000.000.000-00)"
                  value={formData.cpf}
                  onChange={(e) => setFormData({ ...formData, cpf: formatCPF(e.target.value) })}
                  maxLength={14}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#22C55E] focus:ring-1 focus:ring-[#22C55E]"
                />
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-3">
              <label className="block text-xs font-heading font-bold text-[#0A192F] uppercase tracking-wider">
                2. Forma de Pagamento:
              </label>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('pix')}
                  className={`p-3.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                    paymentMethod === 'pix'
                      ? 'border-[#22C55E] bg-emerald-50 text-[#006e2f] shadow-sm'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <QrCode className="w-4 h-4" />
                  <span>Pix (Acesso Imediato)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                    paymentMethod === 'card'
                      ? 'border-[#22C55E] bg-emerald-50 text-[#006e2f] shadow-sm'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Cartão em até 12x</span>
                </button>
              </div>

              {/* Credit Card Input Sub-fields */}
              {paymentMethod === 'card' && (
                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-3 animate-fade-in text-xs">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Número do Cartão</label>
                    <input
                      type="text"
                      required
                      placeholder="0000 0000 0000 0000"
                      value={formData.cardNumber}
                      onChange={(e) => setFormData({ ...formData, cardNumber: formatCardNumber(e.target.value) })}
                      maxLength={19}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#22C55E]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">Validade</label>
                      <input
                        type="text"
                        required
                        placeholder="MM/AA"
                        value={formData.cardExpiry}
                        onChange={(e) => setFormData({ ...formData, cardExpiry: formatCardExpiry(e.target.value) })}
                        maxLength={5}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#22C55E]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">CVV</label>
                      <input
                        type="text"
                        required
                        placeholder="123"
                        value={formData.cardCvv}
                        onChange={(e) => setFormData({ ...formData, cardCvv: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                        maxLength={4}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#22C55E]"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Coupon field */}
            <div className="flex items-center gap-2 bg-emerald-50/80 p-2.5 rounded-lg border border-emerald-200 text-xs">
              <Sparkles className="w-4 h-4 text-[#22C55E] shrink-0" />
              <span className="text-emerald-900 font-medium">
                Cupom <strong>PRIMEIRAAPROVACAO</strong> ativado (70% de desconto)!
              </span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#22C55E] hover:bg-[#16A34A] text-[#0A192F] font-heading font-black text-base py-4 rounded-xl shadow-lg hover:scale-[1.01] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Processando Matrícula...</span>
              ) : (
                <>
                  <span>Finalizar Matrícula e Liberar Plataforma</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>

            <div className="text-center text-[11px] text-slate-500 space-y-1">
              <p>Garantia Incondicional de 7 Dias. Se não gostar, devolvemos 100%.</p>
            </div>

          </form>
        ) : (
          /* SOLD OUT & WAITLIST NOTIFICATION SCREEN (PORTFOLIO DEMO) */
          <div className="py-4 text-center space-y-5 animate-fade-in">
            {/* Status Icon */}
            <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto border border-amber-500/30 shadow-inner">
              <Clock className="w-9 h-9" />
            </div>

            {/* Title & Personalized Message */}
            <div className="space-y-2">
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider bg-amber-100 text-amber-800 px-3 py-1 rounded-full">
                Turma Esgotada • Abertura de Vagas
              </span>
              <h3 className="font-heading font-extrabold text-2xl text-[#0A192F]">
                Que pena! As vagas desta turma se esgotaram ⏳
              </h3>
              <p className="text-slate-600 text-sm max-w-lg mx-auto leading-relaxed">
                Olá, <strong className="text-[#0A192F]">{formData.name || 'Concurseiro(a)'}</strong>! Devido à alta procura, as matrículas para o semestre atual foram totalmente preenchidas.
              </p>
            </div>

            {/* Priority Waitlist Confirmation Card */}
            <div className="bg-emerald-50/90 border border-emerald-200/80 p-4 sm:p-5 rounded-2xl text-xs text-left text-emerald-950 space-y-2.5 max-w-lg mx-auto shadow-sm">
              <div className="font-extrabold text-sm text-[#006e2f] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
                <span>Inscrição Confirmada na Lista de Espera Prioritária!</span>
              </div>
              <p className="text-slate-700 leading-relaxed">
                Cadastramos seu e-mail <strong className="text-slate-900">{formData.email || 'informado'}</strong>. Você receberá um aviso antecipado e o desconto especial de <strong>70% garantido</strong> assim que abrirmos a próxima turma em <strong>10 de Agosto de 2026</strong>.
              </p>
            </div>

            {/* Portfolio Project Disclaimer Note */}
            <div className="bg-slate-100 border border-slate-200/80 p-3.5 rounded-xl text-left max-w-lg mx-auto flex items-start gap-2.5 text-[11px] text-slate-600">
              <Code2 className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-800 font-bold block mb-0.5">Projeto de Portfólio de Desenvolvimento:</strong>
                Esta é uma página de demonstração interativa. Nenhum pagamento real foi processado e nenhum valor foi cobrado do seu cartão/PIX.
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto">
              <button
                onClick={() => {
                  onClose();
                  setIsSuccess(false);
                }}
                className="w-full sm:flex-1 bg-slate-200 hover:bg-slate-300 text-slate-800 font-heading font-bold text-xs sm:text-sm py-3 px-5 rounded-xl transition-all cursor-pointer"
              >
                Fechar
              </button>
              
              <button
                onClick={() => {
                  onClose();
                  setIsSuccess(false);
                  onSuccessAccessDemo();
                }}
                className="w-full sm:flex-1 bg-[#0A192F] hover:bg-slate-800 text-white font-heading font-bold text-xs sm:text-sm py-3 px-5 rounded-xl shadow-md transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Conhecer a Área do Aluno (Demo)</span>
                <ArrowRight className="w-4 h-4 text-[#22C55E]" />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
