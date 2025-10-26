import { Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <img 
                src="/logo.png" 
                alt="ACAfrica Atlas Institute Logo" 
                className="h-8 w-auto"
              />
              <h3 className="text-xl font-bold gradient-text">
                ACAfrica Atlas Institute
              </h3>
            </div>
            <p className="text-sm text-foreground/70">
              {t(
                'Des politiques qui tiennent la mesure du réel.',
                'Policies measured against reality.'
              )}
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-3">{t('Bureaux', 'Offices')}</h4>
            <p className="text-sm text-foreground/70 mb-2">Casablanca, Maroc</p>
            <p className="text-sm text-foreground/70 mb-4">Kigali, Rwanda</p>
            <a 
              href="mailto:zinekassou@gmail.com" 
              className="text-sm text-foreground/70 hover:text-accent transition-colors flex items-center gap-2"
            >
              <Mail className="h-4 w-4" />
              zinekassou@gmail.com
            </a>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-3">{t('Liens', 'Links')}</h4>
            <nav className="space-y-2">
              <a href="#" className="block text-sm text-foreground/70 hover:text-accent transition-colors">
                {t('Confidentialité', 'Privacy')}
              </a>
              <a href="#" className="block text-sm text-foreground/70 hover:text-accent transition-colors">
                {t('Mentions légales', 'Legal')}
              </a>
              <a href="#" className="block text-sm text-foreground/70 hover:text-accent transition-colors">
                Cookies
              </a>
              <a href="#" className="block text-sm text-foreground/70 hover:text-accent transition-colors">
                Sitemap
              </a>
            </nav>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border">
          <p className="text-sm text-foreground/60">
            © {new Date().getFullYear()} ACAfrica Atlas Institute. All rights reserved.
          </p>
          
          <a 
            href="#" 
            className="flex items-center gap-2 text-foreground/70 hover:text-accent transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
