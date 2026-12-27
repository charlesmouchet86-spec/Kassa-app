# Kassa — fabriquer et télécharger l'APK Android

Pour télécharger un APK de test sans installer Android Studio :

1. Ouvrez le dépôt GitHub et allez dans **Actions**.
2. Choisissez **Build Android debug APK**, puis **Run workflow** pour lancer une génération manuelle. Une génération est aussi lancée automatiquement après un push sur `main` ou une pull request.
3. Ouvrez la génération terminée et téléchargez l’artefact **kassa-debug-apk** dans la section **Artifacts**.
4. Décompressez-le, puis installez `app-debug.apk` sur votre téléphone Android. Il s’agit d’une version de test, pas d’une version destinée au Play Store.

Pour générer l’APK sur votre ordinateur, installez Node.js 24+ et Java 21, puis lancez `npm ci` et `npm run apk`. Le fichier se trouve dans `android/app/build/outputs/apk/debug/app-debug.apk`. Le dossier `android/` est créé automatiquement.

Pour lancer l’application dans le navigateur : `npm ci`, puis `npm run dev`.

## Avant de publier
- `src/App.jsx`, en haut : renseigner `CREATOR` (numéros Orange Money / MTN, WhatsApp) et **changer `secret`**.
- Assistant IA : ne mettez jamais votre clé Claude dans l'application. Créez un petit serveur qui reçoit la question,
  appelle l'API Claude avec votre clé, puis changez `AI_URL` (et `AI_HEADERS`) dans `src/App.jsx`.
- Impression : sur Android, « Imprimer » peut être limité ; « Télécharger » et « WhatsApp » fonctionnent.
- La vérification du code d'activation est locale : suffisant pour démarrer, mais pour un contrôle strict des paiements
  il faudra plus tard un serveur ou Google Play Billing.
