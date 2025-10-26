import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const Method = () => {
  const { t } = useLanguage();

  const steps = [
    {
      titleFr: 'Diagnostic rapide & alignement',
      titleEn: 'Rapid diagnosis & alignment',
      descFr: 'Ateliers parties prenantes, cartographie acteurs, revue documentaire.',
      descEn: 'Stakeholder workshops, actor mapping, desk review.',
    },
    {
      titleFr: 'Cadre de résultats',
      titleEn: 'Results framework',
      descFr: 'Théorie du changement, indicateurs, risques.',
      descEn: 'Theory of change, indicators, risks.',
    },
    {
      titleFr: 'Expérimentation/évaluation',
      titleEn: 'Experimentation/evaluation',
      descFr: 'Pilotes, RCT/QED si pertinent, monitoring.',
      descEn: 'Pilots, RCT/QED when relevant, monitoring.',
    },
    {
      titleFr: 'Exécution & transfert',
      titleEn: 'Delivery & handover',
      descFr: 'PMO, rituels, renforcement, passage à l\'échelle.',
      descEn: 'PMO, rituals, capacity transfer, scale-up.',
    },
  ];

  return (
    <section id="method" className="py-24 relative">
      <div className="container mx-auto px-4">
        <header className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('Notre méthode', 'Our method')}
          </h2>
        </header>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary/50 hidden md:block" aria-hidden="true"></div>

            {steps.map((step, index) => (
              <article
                key={index}
                className="relative mb-12 md:ml-20"
              >
                {/* Step number */}
                <div className="absolute -left-20 top-0 w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center font-bold text-xl text-background hidden md:flex">
                  {index + 1}
                </div>

                <div className="glass-card rounded-xl p-6 hover-scale">
                  <div className="flex items-start gap-3 mb-3">
                    <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-1" aria-hidden="true" />
                    <h3 className="text-xl font-semibold">
                      {t(step.titleFr, step.titleEn)}
                    </h3>
                  </div>
                  <p className="text-foreground/70 ml-9">
                    {t(step.descFr, step.descEn)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
