import { Briefcase, Heart, BookOpen, Leaf, Sprout, DollarSign, Shield, Database } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const Sectors = () => {
  const { t } = useLanguage();

  const sectors = [
    { icon: Briefcase, labelFr: 'Emploi & inclusion', labelEn: 'Jobs & inclusion' },
    { icon: Heart, labelFr: 'Santé', labelEn: 'Health' },
    { icon: BookOpen, labelFr: 'Éducation', labelEn: 'Education' },
    { icon: Leaf, labelFr: 'Climat & énergie', labelEn: 'Climate & energy' },
    { icon: Sprout, labelFr: 'Agriculture', labelEn: 'Agriculture' },
    { icon: DollarSign, labelFr: 'Finances publiques', labelEn: 'Public finance' },
    { icon: Shield, labelFr: 'Gouvernance & anticorruption', labelEn: 'Governance & anti-corruption' },
    { icon: Database, labelFr: 'Numérique & data', labelEn: 'Digital & data' },
  ];

  return (
    <section id="sectors" className="py-24 relative">
      <div className="container mx-auto px-4">
        <header className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('Secteurs d\'intervention', 'Sectors')}
          </h2>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {sectors.map((sector, index) => (
            <article
              key={index}
              className="glass-card rounded-xl p-6 text-center hover-scale neon-border group"
            >
              <div className="w-14 h-14 rounded-xl bg-secondary mx-auto mb-4 flex items-center justify-center group-hover:bg-gradient-primary transition-all duration-300">
                <sector.icon className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="text-sm font-medium">
                {t(sector.labelFr, sector.labelEn)}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
