// Configuration EmailJS pour l'envoi d'emails réels
// À configurer avec vos vraies clés EmailJS

export const EMAIL_CONFIG = {
  // Vos identifiants EmailJS (à obtenir sur https://www.emailjs.com/)
  SERVICE_ID: 'YOUR_SERVICE_ID', // Remplacez par votre Service ID
  TEMPLATE_ID: 'YOUR_TEMPLATE_ID', // Remplacez par votre Template ID  
  PUBLIC_KEY: 'YOUR_PUBLIC_KEY', // Remplacez par votre Public Key
  
  // Email de destination
  TO_EMAIL: 'zinekassou@gmail.com',
  
  // Configuration du template EmailJS
  TEMPLATE_PARAMS: {
    to_email: 'zinekassou@gmail.com',
    from_name: 'Site App Vision Afrique',
    subject: 'Nouvelle inscription formation gratuite Google Meet',
  }
};

// Instructions pour configurer EmailJS :
/*
1. Créez un compte sur https://www.emailjs.com/
2. Créez un service email (Gmail, Outlook, etc.)
3. Créez un template d'email avec les variables suivantes :
   - {{user_name}} : Nom de l'utilisateur
   - {{user_email}} : Email de l'utilisateur
   - {{user_organization}} : Organisation
   - {{user_position}} : Fonction
   - {{user_phone}} : Téléphone
   - {{user_message}} : Message optionnel
   - {{registration_date}} : Date d'inscription

4. Remplacez les valeurs dans EMAIL_CONFIG ci-dessus
5. Décommentez le code EmailJS dans emailService.ts
*/
