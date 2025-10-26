import { Button } from './ui/button';
import { ArrowRight, Download } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import heroImage from '@/assets/hero-africa-map.jpg';

export const Hero = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt={t(
            'Carte 3D stylisée de l\'Afrique avec des nœuds réseau lumineux',
            'Stylized 3D map of Africa with glowing network nodes'
          )}
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/70 to-background"></div>
      </div>

      {/* Animated particles overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-accent rounded-full animate-pulse-glow"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-primary rounded-full animate-pulse-glow" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/3 left-1/2 w-2 h-2 bg-accent rounded-full animate-pulse-glow" style={{ animationDelay: '2s' }}></div>
      </div>

      <main id="main" className="relative z-10 container mx-auto px-4 pt-32">
        {/* Logo and Title Section */}
        <div className="flex flex-col lg:flex-row items-center lg:items-center gap-6 lg:gap-8 mb-8">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src="/logo.png" 
              alt="ACAfrica Atlas Institute Logo" 
              className="h-56 md:h-64 lg:h-80 xl:h-96 w-auto"
            />
          </div>
          
          {/* Title and Content */}
          <div className="text-center lg:text-left flex-1">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 max-w-5xl leading-tight">
          {t(
            'Concevoir des politiques publiques efficaces, fondées sur l\'évidence',
            'Designing evidence-based public policies that work'
          )}
        </h1>
        
        <p className="text-lg md:text-xl text-foreground/80 mb-8 max-w-3xl">
          {t(
            'Conseil stratégique, évaluation et mise en œuvre pour des résultats mesurables à l\'échelle de l\'Afrique.',
            'Strategy, evaluation, and delivery for measurable results across Africa.'
          )}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
          <Button 
            size="lg" 
            className="bg-gradient-primary text-primary-foreground hover:opacity-90 transition-opacity gap-2"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            {t('Demander un entretien', 'Request a call')}
            <ArrowRight className="h-5 w-5" />
          </Button>
          
          <Button 
            size="lg" 
            variant="outline" 
            className="border-accent text-foreground hover:bg-accent/10 gap-2"
          >
            <Download className="h-5 w-5" />
            {t('Télécharger la plaquette PDF', 'Download one-pager')}
          </Button>
        </div>
          </div>
        </div>

        {/* Trust row */}
        <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center">
              <span className="text-xs">🌍</span>
            </div>
            <span>{t('Institutions panafricaines', 'Pan-African institutions')}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center">
              <span className="text-xs">🏛️</span>
            </div>
            <span>{t('Ministères', 'Ministries')}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center">
              <span className="text-xs">💼</span>
            </div>
            <span>{t('Fonds & bailleurs', 'Funds & donors')}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center">
              <span className="text-xs">🎓</span>
            </div>
            <span>{t('Think tanks', 'Think tanks')}</span>
          </div>
        </div>

        {/* Tagline */}
        <p className="mt-16 text-sm italic text-muted-foreground">
          {t('Des politiques qui tiennent la mesure du réel.', 'Policies measured against reality.')}
        </p>
      </main>
    </section>
  );
};
