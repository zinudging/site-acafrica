import { Lightbulb, LineChart, Layers, Database, Settings, GraduationCap } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const Services = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: Lightbulb,
      titleFr: 'Conseil stratégique & notes de politique',
      titleEn: 'Strategic advisory & policy briefs',
    },
    {
      icon: LineChart,
      titleFr: 'Évaluation des politiques publiques (RCT, QED, théorie du changement)',
      titleEn: 'Public policy evaluation (RCT, QED, ToC)',
    },
    {
      icon: Layers,
      titleFr: 'Conception de programmes & cadres logiques',
      titleEn: 'Program design & logical frameworks',
    },
    {
      icon: Database,
      titleFr: 'Données & analytics (monitoring, dashboards)',
      titleEn: 'Data & analytics (monitoring, dashboards)',
    },
    {
      icon: Settings,
      titleFr: 'Gouvernance & PMO de réforme',
      titleEn: 'Reform governance & PMO',
    },
    {
      icon: GraduationCap,
      titleFr: 'Renforcement des capacités',
      titleEn: 'Capacity building',
    },
  ];

  return (
    <section id="expertise" className="py-24 relative">
      <div className="container mx-auto px-4">
        <header className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
            {t('Notre expertise', 'Our expertise')}
          </h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
            {t(
              'Chaque mission est calibrée sur le contexte, les contraintes institutionnelles et les objectifs mesurables.',
              'Each engagement is tailored to context, institutional constraints, and measurable goals.'
            )}
          </p>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <article
              key={index}
              className="glass-card rounded-xl p-6 hover-scale neon-border group"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0 group-hover:bg-gradient-primary transition-all duration-300">
                  <service.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-base font-medium leading-snug">
                  {t(service.titleFr, service.titleEn)}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
