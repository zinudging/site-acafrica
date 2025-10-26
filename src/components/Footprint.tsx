import { MapPin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const Footprint = () => {
  const { t } = useLanguage();

  const countries = [
    'Maroc', 'Sénégal', 'Rwanda', 'Kenya', 'Ghana', 'Côte d\'Ivoire', 'Tanzanie', 'Éthiopie', 'Afrique du Sud'
  ];

  return (
    <section id="footprint" className="py-24 relative">
      <div className="container mx-auto px-4">
        <header className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('Notre empreinte', 'Our footprint')}
          </h2>
          <p className="text-foreground/70">
            {t('Présence et interventions à travers l\'Afrique', 'Presence and interventions across Africa')}
          </p>
        </header>

        {/* Stylized Africa visual */}
        <div className="glass-card rounded-3xl p-12 max-w-4xl mx-auto mb-8">
          <div className="relative aspect-square max-w-md mx-auto">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-8xl opacity-20">🌍</div>
            </div>
            
            {/* Pulsing points */}
            <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-accent rounded-full animate-pulse-glow"></div>
            <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-primary rounded-full animate-pulse-glow" style={{ animationDelay: '0.5s' }}></div>
            <div className="absolute bottom-1/3 left-1/2 w-3 h-3 bg-accent rounded-full animate-pulse-glow" style={{ animationDelay: '1s' }}></div>
            <div className="absolute top-1/2 left-1/4 w-3 h-3 bg-primary rounded-full animate-pulse-glow" style={{ animationDelay: '1.5s' }}></div>
            <div className="absolute bottom-1/4 right-1/3 w-3 h-3 bg-accent rounded-full animate-pulse-glow" style={{ animationDelay: '2s' }}></div>
          </div>
        </div>

        {/* Countries list */}
        <div className="flex flex-wrap justify-center gap-3">
          {countries.map((country, index) => (
            <div
              key={index}
              className="glass-card rounded-full px-4 py-2 flex items-center gap-2 text-sm"
            >
              <MapPin className="h-3 w-3 text-accent" aria-hidden="true" />
              <span>{country}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
