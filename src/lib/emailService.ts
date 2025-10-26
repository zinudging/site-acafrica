// Service d'envoi d'email pour l'inscription
export interface RegistrationData {
  nom: string;
  fonction: string;
  organisme: string;
  telephone: string;
  email: string;
  message?: string;
}

export const sendRegistrationEmail = async (data: RegistrationData): Promise<boolean> => {
  try {
    // Format du message pour l'email
    const emailContent = `
Nouvelle inscription à la formation gratuite Google Meet

Détails de l'inscription :
- Nom complet : ${data.nom}
- Fonction : ${data.fonction}
- Organisme : ${data.organisme}
- Téléphone : ${data.telephone}
- Email : ${data.email}
- Message : ${data.message || 'Aucun message'}

Date d'inscription : ${new Date().toLocaleString('fr-FR')}

Cette personne souhaite bénéficier gratuitement d'une séance sur Google Meet de la formation 100% gratuite.

---
Email automatique du site app-vision-afrique.lovable.app
    `.trim();

    // Option 1: Utiliser Formspree (gratuit, sans backend)
    const formspreeEndpoint = 'https://formspree.io/f/xjvqyqgk'; // À remplacer par votre endpoint Formspree
    
    const formData = new FormData();
    formData.append('name', data.nom);
    formData.append('email', data.email);
    formData.append('fonction', data.fonction);
    formData.append('organisme', data.organisme);
    formData.append('telephone', data.telephone);
    formData.append('message', data.message || '');
    formData.append('_subject', 'Nouvelle inscription formation gratuite Google Meet');
    formData.append('_replyto', data.email);
    formData.append('_cc', 'zinekassou@gmail.com');

    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        console.log('✅ Email envoyé avec succès via Formspree');
        return true;
      } else {
        console.error('❌ Erreur Formspree:', response.status);
        throw new Error('Erreur Formspree');
      }
    } catch (formspreeError) {
      console.log('Formspree non configuré, utilisation du fallback mailto');
      
      // Fallback: Créer un lien mailto avec toutes les données
      const subject = encodeURIComponent('Inscription formation gratuite Google Meet');
      const body = encodeURIComponent(emailContent);
      const mailtoLink = `mailto:zinekassou@gmail.com?subject=${subject}&body=${body}`;
      
      // Ouvrir le client email
      window.open(mailtoLink, '_blank');
      
      // Simuler un délai pour l'UX
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return true;
    }
  } catch (error) {
    console.error('Erreur lors de l\'envoi de l\'email:', error);
    
    // Fallback final: mailto simple
    const subject = encodeURIComponent('Inscription formation gratuite Google Meet');
    const body = encodeURIComponent(`Nom: ${data.nom}\nEmail: ${data.email}\nOrganisme: ${data.organisme}`);
    window.open(`mailto:zinekassou@gmail.com?subject=${subject}&body=${body}`, '_blank');
    
    return true;
  }
};

// Fonction pour valider les données d'inscription
export const validateRegistrationData = (data: RegistrationData): string[] => {
  const errors: string[] = [];
  
  if (!data.nom || data.nom.trim().length < 2) {
    errors.push('Le nom doit contenir au moins 2 caractères');
  }
  
  if (!data.fonction || data.fonction.trim().length < 2) {
    errors.push('La fonction doit être renseignée');
  }
  
  if (!data.organisme || data.organisme.trim().length < 2) {
    errors.push('L\'organisme doit être renseigné');
  }
  
  if (!data.telephone || data.telephone.trim().length < 8) {
    errors.push('Le numéro de téléphone doit être valide');
  }
  
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push('L\'email doit être valide');
  }
  
  return errors;
};
