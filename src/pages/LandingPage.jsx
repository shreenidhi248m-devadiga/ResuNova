import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { FeaturesSection } from '../components/FeaturesSection';
import { TemplatesSection } from '../components/TemplatesSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { ProductShowcaseSection } from '../components/ProductShowcaseSection';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { Footer } from '../components/Footer';

export function LandingPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
    }
  }, [hash]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#080D2B]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <TemplatesSection />
        <HowItWorksSection />
        <ProductShowcaseSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
