import { Linkedin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const Team = () => {
  const { t } = useLanguage();

  const profiles = [
    {
      nameFr: 'Expert en évaluation',
      nameEn: 'Evaluation expert',
      domainFr: 'Économie du développement, méthodes quasi-expérimentales',
      domainEn: 'Development economics, quasi-experimental methods',
      pubsFr: 'Publications sur l\'évaluation d\'impact en santé publique',
      pubsEn: 'Publications on impact evaluation in public health',
    },
    {
      nameFr: 'Stratège politique',
      nameEn: 'Policy strategist',
      domainFr: 'Gouvernance publique, réforme institutionnelle',
      domainEn: 'Public governance, institutional reform',
      pubsFr: 'Conseiller auprès de gouvernements africains',
      pubsEn: 'Advisor to African governments',
    },
    {
      nameFr: 'Spécialiste données',
      nameEn: 'Data specialist',
      domainFr: 'Analytics, systèmes de monitoring',
      domainEn: 'Analytics, monitoring systems',
      pubsFr: 'Infrastructure de données pour politiques publiques',
      pubsEn: 'Data infrastructure for public policy',
    },
  ];

  return (
    <section id="team" className="py-24 relative">
      <div className="container mx-auto px-4">
        <header className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('Équipe', 'Team')}
          </h2>
        </header>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {profiles.map((profile, index) => (
            <article
              key={index}
              className="glass-card rounded-2xl p-6 hover-scale"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-primary mx-auto mb-4"></div>
              
              <h3 className="text-xl font-semibold text-center mb-2">
                {t(profile.nameFr, profile.nameEn)}
              </h3>
              
              <p className="text-sm text-foreground/70 text-center mb-4">
                {t(profile.domainFr, profile.domainEn)}
              </p>
              
              <p className="text-xs text-muted-foreground text-center mb-4">
                {t(profile.pubsFr, profile.pubsEn)}
              </p>

              <div className="flex justify-center">
                <a 
                  href="#" 
                  className="inline-flex items-center gap-2 text-sm text-primary hover:text-accent transition-colors"
                  aria-label={t('Profil LinkedIn', 'LinkedIn profile')}
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="text-center text-foreground/70 max-w-2xl mx-auto">
          {t(
            'Réseau de chercheurs et praticiens mobilisable à la demande.',
            'On-demand network of researchers and practitioners.'
          )}
        </p>
      </div>
    </section>
  );
};
