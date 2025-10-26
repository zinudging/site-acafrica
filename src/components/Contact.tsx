import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle2, Mail, Phone, User, Building, Briefcase } from 'lucide-react';
import { sendRegistrationEmail, validateRegistrationData } from '@/lib/emailService';

interface FormData {
  nom: string;
  fonction: string;
  organisme: string;
  telephone: string;
  email: string;
  message?: string;
}

export const Contact = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [isGoogleSignedIn, setIsGoogleSignedIn] = useState(false);
  const [userInfo, setUserInfo] = useState<any>(null);
  const [formData, setFormData] = useState<FormData>({
    nom: '',
    fonction: '',
    organisme: '',
    telephone: '',
    email: '',
    message: ''
  });

  const handleGoogleSignIn = async () => {
    try {
      // Simulation de l'authentification Google
      // Dans un vrai projet, vous utiliseriez Google OAuth
      const mockUserInfo = {
        name: 'Utilisateur Google',
        email: 'user@example.com',
        picture: ''
      };
      
      setUserInfo(mockUserInfo);
      setIsGoogleSignedIn(true);
      setFormData(prev => ({
        ...prev,
        nom: mockUserInfo.name,
        email: mockUserInfo.email
      }));
      
      toast({
        title: t('Connexion réussie', 'Login successful'),
        description: t('Vous êtes connecté avec Google', 'You are logged in with Google'),
      });
    } catch (error) {
      toast({
        title: t('Erreur de connexion', 'Login error'),
        description: t('Impossible de se connecter avec Google', 'Unable to login with Google'),
        variant: 'destructive'
      });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const sendEmail = async (data: FormData) => {
    try {
      // Validation des données
      const validationErrors = validateRegistrationData(data);
      if (validationErrors.length > 0) {
        toast({
          title: t('Données invalides', 'Invalid data'),
          description: validationErrors.join(', '),
          variant: 'destructive'
        });
        return false;
      }

      // Envoi de l'email vers zinekassou@gmail.com
      const success = await sendRegistrationEmail(data);
      return success;
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error);
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isGoogleSignedIn) {
      toast({
        title: t('Connexion requise', 'Login required'),
        description: t('Veuillez vous connecter avec Google d\'abord', 'Please login with Google first'),
        variant: 'destructive'
      });
      return;
    }

    const success = await sendEmail(formData);
    
    if (success) {
      setSubmitted(true);
      toast({
        title: t('Inscription réussie', 'Registration successful'),
        description: t('Votre demande de séance Google Meet a été envoyée !', 'Your Google Meet session request has been sent!'),
      });
    } else {
      toast({
        title: t('Erreur d\'envoi', 'Send error'),
        description: t('Impossible d\'envoyer votre demande', 'Unable to send your request'),
        variant: 'destructive'
      });
    }
  };

  if (submitted) {
    return (
      <section id="contact" className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto glass-card rounded-2xl p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-8 w-8 text-accent" />
            </div>
            <h2 className="text-3xl font-bold mb-4">
              {t('Inscription réussie !', 'Registration successful!')}
            </h2>
            <p className="text-foreground/70">
              {t(
                'Merci pour votre inscription ! Nous vous contacterons sous 24-48h pour organiser votre séance de formation gratuite sur Google Meet.',
                'Thank you for your registration! We will contact you within 24-48h to organize your free Google Meet training session.'
              )}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-4">
        <header className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('Inscription Gratuite', 'Free Registration')}
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            {t(
              'Inscrivez-vous gratuitement pour bénéficier d\'une séance de formation 100% gratuite sur Google Meet.',
              'Register for free to benefit from a 100% free Google Meet training session.'
            )}
          </p>
        </header>

        {/* Bouton de connexion Google */}
        {!isGoogleSignedIn && (
          <div className="max-w-2xl mx-auto glass-card rounded-2xl p-8 mb-8">
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-4">
                {t('Connectez-vous avec Google', 'Sign in with Google')}
              </h3>
              <p className="text-foreground/70 mb-6">
                {t(
                  'Veuillez d\'abord vous connecter avec votre compte Google pour continuer',
                  'Please first sign in with your Google account to continue'
                )}
              </p>
              <Button 
                onClick={handleGoogleSignIn}
                size="lg" 
                className="bg-gradient-primary text-primary-foreground hover:opacity-90 gap-2"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                {t('S\'inscrire avec Google', 'Sign up with Google')}
              </Button>
            </div>
          </div>
        )}

        {/* Formulaire d'inscription */}
        {isGoogleSignedIn && (
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto glass-card rounded-2xl p-8">
            {/* Statut de connexion Google */}
            <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-green-800 dark:text-green-200">
                    {t('Connecté avec Google', 'Connected with Google')}
                  </p>
                  <p className="text-sm text-green-600 dark:text-green-300">
                    {userInfo?.email}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="nom" className="block text-sm font-medium mb-2 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {t('Nom complet', 'Full name')} *
                </label>
                <Input 
                  id="nom"
                  name="nom"
                  value={formData.nom}
                  onChange={handleInputChange}
                  required 
                  className="bg-secondary border-border"
                  placeholder={t('Votre nom complet', 'Your full name')}
                />
              </div>
              
              <div>
                <label htmlFor="fonction" className="block text-sm font-medium mb-2 flex items-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  {t('Fonction', 'Position')} *
                </label>
                <Input 
                  id="fonction"
                  name="fonction"
                  value={formData.fonction}
                  onChange={handleInputChange}
                  required 
                  className="bg-secondary border-border"
                  placeholder={t('Votre fonction', 'Your position')}
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="organisme" className="block text-sm font-medium mb-2 flex items-center gap-2">
                  <Building className="w-4 h-4" />
                  {t('Organisme', 'Organization')} *
                </label>
                <Input 
                  id="organisme"
                  name="organisme"
                  value={formData.organisme}
                  onChange={handleInputChange}
                  required 
                  className="bg-secondary border-border"
                  placeholder={t('Votre organisation', 'Your organization')}
                />
              </div>
              
              <div>
                <label htmlFor="telephone" className="block text-sm font-medium mb-2 flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  {t('Numéro de téléphone', 'Phone number')} *
                </label>
                <Input 
                  id="telephone"
                  name="telephone"
                  type="tel"
                  value={formData.telephone}
                  onChange={handleInputChange}
                  required 
                  className="bg-secondary border-border"
                  placeholder={t('Votre numéro', 'Your phone number')}
                />
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="email" className="block text-sm font-medium mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email *
              </label>
              <Input 
                id="email"
                name="email"
                type="email" 
                value={formData.email}
                onChange={handleInputChange}
                required 
                className="bg-secondary border-border"
                placeholder="votre@email.com"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="message" className="block text-sm font-medium mb-2">
                {t('Message (optionnel)', 'Message (optional)')}
              </label>
              <Textarea 
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={4}
                className="bg-secondary border-border"
                placeholder={t('Décrivez brièvement vos besoins...', 'Briefly describe your needs...')}
              />
            </div>

            <div className="mb-6">
              <label className="flex items-start gap-3">
                <input 
                  type="checkbox" 
                  required 
                  className="mt-1 accent-primary"
                />
                <span className="text-sm text-foreground/70">
                  {t(
                    'J\'accepte de recevoir des informations sur la formation gratuite et que mes données soient utilisées pour traiter ma demande.',
                    'I agree to receive information about the free training and that my data may be used to process my request.'
                  )}
                </span>
              </label>
            </div>

            <Button 
              type="submit" 
              size="lg" 
              className="w-full bg-gradient-primary text-primary-foreground hover:opacity-90"
            >
              {t('Je bénéficie gratuitement d\'une séance sur Google Meet de la formation 100% gratuite', 'I benefit from a free Google Meet session of the 100% free training')}
            </Button>
          </form>
        )}
      </div>
    </section>
  );
};
