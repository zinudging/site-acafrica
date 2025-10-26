import { TrendingUp } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const CaseSnapshots = () => {
  const { t } = useLanguage();

  const cases = [
    {
      sectorFr: 'Éducation',
      sectorEn: 'Education',
      challengeFr: 'Amélioration de la rétention scolaire',
      challengeEn: 'Improving school retention',
      resultFr: '+14% de rétention en 12 mois (pilote)',
      resultEn: '+14% retention in 12 months (pilot)',
    },
    {
      sectorFr: 'Santé',
      sectorEn: 'Health',
      challengeFr: 'Optimisation parcours patient primaire',
      challengeEn: 'Optimizing primary patient pathway',
      resultFr: '-18% délais moyens',
      resultEn: '-18% average wait times',
    },
    {
      sectorFr: 'Emploi',
      sectorEn: 'Employment',
      challengeFr: 'Dispositif jeunes NEET',
      challengeEn: 'NEET youth program',
      resultFr: '1,6× insertion vs baseline',
      resultEn: '1.6× placement vs baseline',
    },
  ];

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        <header className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('Études de cas', 'Case snapshots')}
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            {t(
              'Exemples anonymisés de transformations mesurables',
              'Anonymized examples of measurable transformations'
            )}
          </p>
        </header>

        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((caseStudy, index) => (
            <article
              key={index}
              className="glass-card rounded-2xl p-8 hover-scale neon-border"
            >
              <div className="inline-block px-3 py-1 rounded-full bg-secondary text-xs font-medium mb-4">
                {t(caseStudy.sectorFr, caseStudy.sectorEn)}
              </div>
              
              <h3 className="text-xl font-semibold mb-4">
                {t(caseStudy.challengeFr, caseStudy.challengeEn)}
              </h3>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/10 border border-accent/20">
                <TrendingUp className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs text-foreground/60 mb-1">
                    {t('Résultat', 'Result')}
                  </div>
                  <div className="font-semibold text-accent">
                    {t(caseStudy.resultFr, caseStudy.resultEn)}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
