import { useState } from 'react';
import { AuthTrialModal } from './components/AuthTrialModal';
import { FaqSection } from './components/FaqSection';
import { FeaturesBentoSection } from './components/FeaturesBentoSection';
import { FinalCtaFooter } from './components/FinalCtaFooter';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { ProductShowcaseSection } from './components/ProductShowcaseSection';
import { SocialProofSection } from './components/SocialProofSection';
import { TestimonialsSection } from './components/TestimonialsSection';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'trial'>('trial');
  const [selectedPlan, setSelectedPlan] = useState<'starter' | 'pro' | 'business'>('pro');

  const handleOpenAuth = (
    mode: 'login' | 'trial',
    plan: 'starter' | 'pro' | 'business' = 'pro',
  ) => {
    setAuthMode(mode);
    setSelectedPlan(plan);
    setModalOpen(true);
  };

  const handleSelectPlan = (plan: 'starter' | 'pro' | 'business') => {
    handleOpenAuth('trial', plan);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] text-[#0A0F29]">
      <Navbar onOpenAuth={handleOpenAuth} />

      <main>
        <HeroSection onOpenAuth={handleOpenAuth} />
        <SocialProofSection />
        <FeaturesBentoSection />
        <HowItWorksSection />
        <ProductShowcaseSection />
        <TestimonialsSection />
        <PricingSection onSelectPlan={handleSelectPlan} />
        <FaqSection />
      </main>

      <FinalCtaFooter onOpenAuth={handleOpenAuth} />

      <AuthTrialModal
        open={modalOpen}
        mode={authMode}
        selectedPlan={selectedPlan}
        onClose={() => setModalOpen(false)}
        onSwitchMode={setAuthMode}
        onSelectPlan={setSelectedPlan}
      />
    </div>
  );
}
