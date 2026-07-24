import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CredibilityBar } from './components/CredibilityBar';
import { VehicleShiftComparison } from './components/VehicleShiftComparison';
import { InteractivePlanner } from './components/InteractivePlanner';
import { Timeline90D } from './components/Timeline90D';
import { ModulesSection } from './components/ModulesSection';
import { RoiCalculator } from './components/RoiCalculator';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { PricingGuaranteeSection } from './components/PricingGuaranteeSection';
import { Footer } from './components/Footer';
import { StickyCta } from './components/StickyCta';
import { DiagnosticQuizModal } from './components/DiagnosticQuizModal';
import { CheckoutModal } from './components/CheckoutModal';
import { StudentPlatformDemo } from './components/StudentPlatformDemo';

export default function App() {
  const [activeView, setActiveView] = useState<'landing' | 'demo'>('landing');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  const handleOpenCheckout = () => {
    setIsCheckoutOpen(true);
  };

  const handleOpenQuiz = () => {
    setIsQuizOpen(true);
  };

  const handleSuccessAccessDemo = () => {
    setActiveView('demo');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#fbf9fb] text-[#1e293b] font-sans antialiased selection:bg-[#22C55E]/30">
      
      {/* Header Navigation */}
      <Header
        activeView={activeView}
        setActiveView={setActiveView}
        onOpenCheckout={handleOpenCheckout}
      />

      {/* Main View Router */}
      {activeView === 'landing' ? (
        <main>
          {/* HERO SECTION WITH DYNAMIC INCREASING NUMBERS */}
          <HeroSection
            onOpenCheckout={handleOpenCheckout}
            onOpenQuiz={handleOpenQuiz}
            onOpenDemo={() => setActiveView('demo')}
          />

          {/* Credibility Bar ticker */}
          <CredibilityBar />

          {/* Vehicle Shift Comparison */}
          <VehicleShiftComparison onOpenCheckout={handleOpenCheckout} />

          {/* Interactive 90-Day Planner Generator */}
          <InteractivePlanner onOpenCheckout={handleOpenCheckout} />

          {/* 3-Phase Timeline */}
          <Timeline90D />

          {/* Curriculum Modules */}
          <ModulesSection onOpenCheckout={handleOpenCheckout} />

          {/* Interactive ROI Calculator */}
          <RoiCalculator onOpenCheckout={handleOpenCheckout} />

          {/* Approved Student Testimonials */}
          <TestimonialsSection />

          {/* FAQ Section */}
          <FaqSection />

          {/* Offer & 7-Day Guarantee */}
          <PricingGuaranteeSection onOpenCheckout={handleOpenCheckout} />

          {/* Sticky Bottom Floating CTA */}
          <StickyCta onOpenCheckout={handleOpenCheckout} />

          {/* Footer */}
          <Footer onOpenCheckout={handleOpenCheckout} />
        </main>
      ) : (
        /* STUDENT PLATFORM DEMO INTERACTIVE PORTAL */
        <StudentPlatformDemo onBackToLanding={() => setActiveView('landing')} />
      )}

      {/* Modals */}
      <DiagnosticQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        onOpenCheckout={handleOpenCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onSuccessAccessDemo={handleSuccessAccessDemo}
      />

    </div>
  );
}
