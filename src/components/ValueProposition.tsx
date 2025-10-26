import { Target, BarChart3, Cog } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const ValueProposition = () => {
  const { t } = useLanguage();

  const pillars = [
    {
      icon: Target,
      titleFr: 'Stratégie fondée sur la preuve',
      titleEn: 'Evidence-based strategy',
      textFr: 'Nous transformons des données complexes en décisions politiques claires, actionnables et soutenables.',
      textEn: 'We translate complex data into clear, actionable, and sustainable policy choices.',
    },
    {
      icon: BarChart3,
      titleFr: 'Évaluation & impact',
      titleEn: 'Evaluation & impact',
      textFr: 'Conception d\'indicateurs, contre-factuals et dispositifs d\'évaluation crédibles.',
      textEn: 'Robust indicators, counterfactuals, and credible evaluation designs.',
    },
    {
      icon: Cog,
      titleFr: 'Mise en œuvre & gouvernance',
      titleEn: 'Delivery & governance',
      textFr: 'Modèles de gouvernance, PMO et feuille de route pour l\'exécution.',
      textEn: 'Governance models, PMO, and delivery roadmaps.',
    },
  ];

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <article
              key={index}
              className="glass-card rounded-2xl p-8 hover-scale neon-border"
            >
              <div className="mb-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center">
                  <pillar.icon className="h-7 w-7 text-background" aria-hidden="true" />
                </div>
              </div>
              
              <h3 className="text-2xl font-semibold mb-4">
                {t(pillar.titleFr, pillar.titleEn)}
              </h3>
              
              <p className="text-foreground/70 leading-relaxed">
                {t(pillar.textFr, pillar.textEn)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
