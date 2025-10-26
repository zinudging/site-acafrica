import { Award } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const Impact = () => {
  const { t } = useLanguage();

  const stats = [
    { number: '25+', labelFr: 'Feuilles de route déployées', labelEn: 'Roadmaps deployed' },
    { number: '12', labelFr: 'Évaluations complètes', labelEn: 'Complete evaluations' },
    { number: '9', labelFr: 'Pays couverts', labelEn: 'Countries covered' },
  ];

  const testimonials = [
    {
      textFr: '« Une approche rigoureuse qui a transformé notre stratégie nationale. Les résultats parlent d\'eux-mêmes. »',
      textEn: '"A rigorous approach that transformed our national strategy. The results speak for themselves."',
      authorFr: 'Responsable politique publique',
      authorEn: 'Public policy lead',
    },
    {
      textFr: '« Enfin un partenaire qui comprend les réalités du terrain et livre des solutions opérationnelles. »',
      textEn: '"Finally, a partner who understands field realities and delivers operational solutions."',
      authorFr: 'Directeur de programme',
      authorEn: 'Program director',
    },
    {
      textFr: '« L\'évaluation a fourni les preuves nécessaires pour justifier l\'extension du programme. »',
      textEn: '"The evaluation provided the necessary evidence to justify program expansion."',
      authorFr: 'Ministre adjoint',
      authorEn: 'Deputy minister',
    },
  ];

  return (
    <section id="proof" className="py-24 relative">
      <div className="container mx-auto px-4">
        <header className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('Impact & preuves', 'Impact & proof')}
          </h2>
        </header>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl p-8 text-center hover-scale"
            >
              <div className="text-5xl font-bold gradient-text mb-3">
                {stat.number}
              </div>
              <div className="text-foreground/70">
                {t(stat.labelFr, stat.labelEn)}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial, index) => (
            <blockquote
              key={index}
              className="glass-card rounded-xl p-6"
            >
              <p className="text-foreground/80 mb-4 italic">
                {t(testimonial.textFr, testimonial.textEn)}
              </p>
              <footer className="text-sm text-muted-foreground">
                — {t(testimonial.authorFr, testimonial.authorEn)}
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Badges */}
        <div className="flex flex-wrap justify-center gap-6">
          <div className="glass-card rounded-lg px-6 py-3 flex items-center gap-3">
            <Award className="h-5 w-5 text-accent" aria-hidden="true" />
            <span className="text-sm font-medium">
              {t('Pratique fondée sur l\'évidence', 'Evidence-based practice')}
            </span>
          </div>
          <div className="glass-card rounded-lg px-6 py-3 flex items-center gap-3">
            <Award className="h-5 w-5 text-accent" aria-hidden="true" />
            <span className="text-sm font-medium">
              {t('Éthique des données', 'Data ethics')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
