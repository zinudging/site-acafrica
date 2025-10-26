# Configuration de l'envoi d'emails

## Modifications effectuées

✅ **Authentification Google** : Bouton de connexion Google ajouté
✅ **Formulaire d'inscription** : Champs nom, fonction, organisme, téléphone, email
✅ **Bouton Google Meet** : "Je bénéficie gratuitement d'une séance sur Google Meet"
✅ **Envoi d'emails** : Configuration pour envoyer vers zinekassou@gmail.com

## Pour activer l'envoi d'emails réels

### Option 1 : EmailJS (Recommandée - Simple)

1. **Créer un compte EmailJS**
   - Allez sur https://www.emailjs.com/
   - Créez un compte gratuit

2. **Configurer le service email**
   - Ajoutez votre compte Gmail (zinekassou@gmail.com)
   - Ou utilisez un autre service email

3. **Créer un template d'email**
   ```
   Sujet: Nouvelle inscription formation gratuite Google Meet
   
   Contenu:
   Nouvelle inscription à la formation gratuite Google Meet
   
   Détails de l'inscription :
   - Nom complet : {{user_name}}
   - Fonction : {{user_position}}
   - Organisme : {{user_organization}}
   - Téléphone : {{user_phone}}
   - Email : {{user_email}}
   - Message : {{user_message}}
   
   Date d'inscription : {{registration_date}}
   
   Cette personne souhaite bénéficier gratuitement d'une séance sur Google Meet de la formation 100% gratuite.
   ```

4. **Mettre à jour la configuration**
   - Ouvrez `src/lib/emailConfig.ts`
   - Remplacez les valeurs par vos vraies clés EmailJS

5. **Activer EmailJS dans le code**
   - Ouvrez `src/lib/emailService.ts`
   - Décommentez la section EmailJS (lignes 40-60)
   - Supprimez la simulation

### Option 2 : Backend personnalisé

Si vous préférez un backend personnalisé, vous pouvez :

1. Créer un endpoint API qui envoie les emails
2. Modifier `src/lib/emailService.ts` pour appeler votre API
3. Utiliser Nodemailer, SendGrid, ou AWS SES

## Test de la fonctionnalité

1. **Lancer le site** : `npm run dev`
2. **Tester l'inscription** :
   - Cliquer sur "S'inscrire avec Google"
   - Remplir le formulaire
   - Cliquer sur le bouton Google Meet
   - Vérifier les emails reçus

## Notes importantes

- L'authentification Google est simulée pour le moment
- Pour l'authentification Google réelle, configurez Google OAuth
- Les emails sont actuellement simulés (voir console du navigateur)
- Toutes les données sont validées avant envoi

## Prochaines étapes recommandées

1. Configurer EmailJS pour l'envoi d'emails réels
2. Intégrer l'authentification Google OAuth réelle
3. Ajouter une base de données pour stocker les inscriptions
4. Configurer Google Meet pour les séances automatiques
