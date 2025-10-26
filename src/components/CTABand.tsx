import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const CTABand = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="glass-card rounded-3xl p-12 text-center max-w-4xl mx-auto neon-border">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            {t(
              'Inscrivez-vous gratuitement à notre formation',
              'Register for free to our training'
            )}
          </h2>
          
          <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto">
            {t(
              'Bénéficiez d\'une séance de formation 100% gratuite sur Google Meet pour découvrir nos méthodes et solutions.',
              'Benefit from a 100% free Google Meet training session to discover our methods and solutions.'
            )}
          </p>

          <Button 
            size="lg" 
            className="bg-gradient-primary text-primary-foreground hover:opacity-90 transition-opacity gap-2"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            {t('S\'inscrire gratuitement', 'Sign up for free')}
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};
