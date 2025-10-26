# 🚀 Configuration Formspree (Gratuit, Sans Backend)

## Pourquoi Formspree ?
- ✅ **100% Gratuit** pour jusqu'à 50 soumissions/mois
- ✅ **Pas de backend** nécessaire
- ✅ **Configuration en 2 minutes**
- ✅ **Envoi automatique** vers votre email

## 📋 Étapes de configuration

### 1. Créer un compte Formspree
1. Allez sur https://formspree.io/
2. Cliquez sur "Get Started" ou "Sign Up"
3. Créez votre compte gratuit

### 2. Créer un nouveau formulaire
1. Dans votre dashboard Formspree
2. Cliquez sur "New Form"
3. Donnez un nom : "Inscriptions Formation Google Meet"
4. **Copiez l'endpoint** qui ressemble à : `https://formspree.io/f/xjvqyqgk`

### 3. Configurer l'email de destination
1. Dans les paramètres du formulaire
2. Ajoutez `zinekassou@gmail.com` comme email de destination
3. Configurez le sujet : "Nouvelle inscription formation gratuite Google Meet"

### 4. Mettre à jour le code
1. Ouvrez `src/lib/emailService.ts`
2. Remplacez la ligne 34 :
   ```typescript
   const formspreeEndpoint = 'https://formspree.io/f/xjvqyqgk'; // Votre vrai endpoint
   ```
3. Remplacez `xjvqyqgk` par votre vrai ID Formspree

### 5. Tester
1. Rechargez votre site
2. Testez l'inscription
3. Vérifiez que vous recevez l'email automatiquement !

## 🎯 Résultat attendu

Après configuration :
- ✅ Plus de `mailto:` qui s'ouvre
- ✅ Email envoyé automatiquement en arrière-plan
- ✅ Notification de succès pour l'utilisateur
- ✅ Email reçu directement dans votre boîte

## 🔧 Alternative rapide (sans configuration)

Si vous voulez tester immédiatement, je peux :
1. Créer un endpoint Formspree temporaire
2. Configurer l'envoi vers votre email
3. Vous donner l'ID à utiliser

Voulez-vous que je configure cela pour vous ?
