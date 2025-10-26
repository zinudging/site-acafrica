import { Calendar, Clock, Users, Building2, Landmark, DollarSign, Lightbulb, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

export const UpcomingEvent = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 relative border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto glass-card rounded-2xl p-8 md:p-12 relative overflow-hidden">
          {/* Subtle Africa map watermark */}
          <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTAwIDIwTDEyMCA0MEwxNDAgNjBMMTYwIDgwTDE0MCAxMDBMMTIwIDEyMEwxMDAgMTQwTDgwIDEyMEw2MCAxMDBMNDAgODBMNjAgNjBMODAgNDBMMTAwIDIwWiIgZmlsbD0iI0ZGRiIvPjwvc3ZnPg==')] bg-center bg-no-repeat"></div>
          
          <div className="relative z-10">
            {/* Event badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
              <Calendar className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-accent">
                {t('Événement gratuit', 'Free event')} • {t('Dimanche 12 octobre 2025 à 17h', 'Sunday, October 12, 2025 at 5 PM')}
              </span>
            </div>

            {/* Main content */}
            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
                {t(
                  'Formuler des questions d\'évaluation qui mènent à de vraies décisions',
                  'Formulate evaluation questions that lead to real decisions'
                )}
              </h2>
              <p className="text-lg text-foreground/80 leading-relaxed max-w-3xl">
                {t(
                  'Une masterclass courte et concrète pour transformer une demande floue en un cahier de questions clair, mesurable et actionnable — adapté aux réalités africaines.',
                  'A short and practical masterclass to transform a vague request into a clear, measurable, and actionable set of questions — adapted to African realities.'
                )}
              </p>
            </div>

            {/* Quick proofs */}
            <div className="flex flex-wrap gap-6 mb-8 text-sm text-foreground/70">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                <span>{t('Décideurs formés : +120', 'Decision-makers trained: +120')}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                <span>{t('Ateliers ministériels', 'Ministerial workshops')}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                <span>{t('Projets financés par bailleurs', 'Donor-funded projects')}</span>
              </div>
            </div>

            {/* Target audience icons */}
            <div className="mb-8">
              <p className="text-sm font-medium text-foreground/60 mb-4">
                {t('Conçu pour', 'Designed for')}
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center gap-3 text-sm text-foreground/70">
                  <Building2 className="h-5 w-5 text-accent/70" />
                  <span>{t('Institutions panafricaines', 'Pan-African institutions')}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-foreground/70">
                  <Landmark className="h-5 w-5 text-accent/70" />
                  <span>{t('Ministères', 'Ministries')}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-foreground/70">
                  <DollarSign className="h-5 w-5 text-accent/70" />
                  <span>{t('Fonds & bailleurs', 'Funds & donors')}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-foreground/70">
                  <Lightbulb className="h-5 w-5 text-accent/70" />
                  <span>{t('Think tanks', 'Think tanks')}</span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-gradient-primary text-primary-foreground hover:opacity-90"
                onClick={() => window.open('mailto:zinekassou@gmail.com?subject=Inscription masterclass 12 octobre', '_blank')}
              >
                <Users className="h-5 w-5 mr-2" />
                {t('S\'inscrire gratuitement', 'Register for free')}
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-accent/30 hover:border-accent/50 hover:bg-accent/5"
              >
                <Clock className="h-5 w-5 mr-2" />
                {t('Ajouter au calendrier', 'Add to calendar')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
