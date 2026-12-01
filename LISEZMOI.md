# Kassa — fabriquer l'APK (Android)

Prérequis (une seule fois) : Node.js 18+, Android Studio (avec le SDK Android), Java 17.

1. Dans ce dossier :  `npm install`
2. Tester dans le navigateur :  `npm run dev`
3. Ajouter Android (une seule fois) :  `npx cap add android`
4. Fabriquer l'APK de test :  `npm run apk`
   → fichier : `android/app/build/outputs/apk/debug/app-debug.apk` (à installer sur le téléphone)
5. Pour Google Play : ouvrir `android/` dans Android Studio → Build → Generate Signed Bundle (AAB).

## Avant de publier
- `src/App.jsx`, en haut : renseigner `CREATOR` (numéros Orange Money / MTN, WhatsApp) et **changer `secret`**.
- Assistant IA : ne mettez jamais votre clé Claude dans l'application. Créez un petit serveur qui reçoit la question,
  appelle l'API Claude avec votre clé, puis changez `AI_URL` (et `AI_HEADERS`) dans `src/App.jsx`.
- Impression : sur Android, « Imprimer » peut être limité ; « Télécharger » et « WhatsApp » fonctionnent.
- La vérification du code d'activation est locale : suffisant pour démarrer, mais pour un contrôle strict des paiements
  il faudra plus tard un serveur ou Google Play Billing.
