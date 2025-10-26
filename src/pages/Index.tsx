import { LanguageProvider } from '@/contexts/LanguageContext';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { ValueProposition } from '@/components/ValueProposition';
import { Services } from '@/components/Services';
import { Method } from '@/components/Method';
import { Sectors } from '@/components/Sectors';
import { Impact } from '@/components/Impact';
import { CaseSnapshots } from '@/components/CaseSnapshots';
import { Footprint } from '@/components/Footprint';
import { UpcomingEvent } from '@/components/UpcomingEvent';
import { CTABand } from '@/components/CTABand';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Index = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Navigation />
        <Hero />
        <UpcomingEvent />
        <ValueProposition />
        <Services />
        <Method />
        <Sectors />
        <Impact />
        <CaseSnapshots />
        <Footprint />
        <CTABand />
        <Contact />
        <Footer />

        {/* Back to top button */}
        {showBackToTop && (
          <Button
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-40 rounded-full w-12 h-12 p-0 bg-gradient-primary shadow-lg hover:opacity-90 transition-opacity"
            aria-label="Back to top"
          >
            <ArrowUp className="h-5 w-5" />
          </Button>
        )}
      </div>
    </LanguageProvider>
  );
};

export default Index;
