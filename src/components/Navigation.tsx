
import { useEffect, useState } from 'react';
import { Button } from './ui/button';
import { Languages } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'home', label: t('Accueil', 'Home') },
    { id: 'expertise', label: t('Expertise', 'Expertise') },
    { id: 'method', label: t('Méthode', 'Method') },
    { id: 'sectors', label: t('Secteurs', 'Sectors') },
    { id: 'proof', label: t('Preuves', 'Proof') },
    { id: 'team', label: t('Équipe', 'Team') },
    { id: 'footprint', label: t('Empreinte', 'Footprint') },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-lg">
        {t('Aller au contenu principal', 'Skip to main content')}
      </a>
      
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-background/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}
        role="navigation"
        aria-label={t('Navigation principale', 'Main navigation')}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => scrollToSection('home')}
              className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background rounded"
            >
              <img 
                src="/logo.png" 
                alt="ACAfrica Atlas Institute Logo" 
                className="h-16 w-auto"
              />
              <span className="text-xl font-bold gradient-text hidden sm:block">
                ACAfrica Atlas Institute
              </span>
            </button>

            <div className="hidden md:flex items-center gap-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-sm text-foreground/80 hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background rounded"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="gap-2"
              aria-label={t('Changer la langue en anglais', 'Switch language to French')}
            >
              <Languages className="h-4 w-4" />
              <span className="font-semibold">{language.toUpperCase()}</span>
            </Button>
          </div>
        </div>
      </nav>
    </>
  );
};
