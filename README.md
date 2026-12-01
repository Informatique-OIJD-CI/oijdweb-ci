# Site OIJD, Section CIV (version provisoire)

Site Next.js (App Router) en attendant le site définitif.
Aucun TypeScript, aucune base de données : du React, du CSS Modules et des fichiers de données.
Les informations viennent du site officiel https://oijd.vercel.app/.

## Démarrer

```bash
npm install
cp .env.example .env.local   # puis remplissez les valeurs (voir plus bas)
npm run dev                  # http://localhost:3000
```

Copiez aussi les logos :

- `LogoOijd.svg` vers `public/logo.svg` (menu et pied de page)
- `LogoOijd.ico` vers `app/favicon.ico`

## Où modifier quoi ?

| Je veux changer…                        | Fichier                                          |
|-----------------------------------------|--------------------------------------------------|
| Nom, accroche, e-mail, téléphone, menu  | `data/site.js`                                   |
| Les 4 chapitres plein écran de l'accueil| `data/parcours.js`                               |
| Les 14 départements                     | `data/departements.js`                           |
| Le bureau exécutif                      | `data/membres.js`                                |
| Appels et opportunités                  | `data/appels.js`                                 |
| Actualités                              | `data/actualites.js` (ou `/admin`)               |
| Activités                               | `data/activites.js`                              |
| Partenaires                             | `data/partenaires.js`                            |
| Textes de la page À propos              | `data/apropos.js`                                |
| Les champs des formulaires              | `data/formulaires.js`                            |
| Les villes reliées sur le globe         | `data/reseau.js`                                 |
| Couleurs, polices, espacements          | `app/globals.css` (variables en haut)            |
| Le look d'un composant                  | `components/<Nom>/<Nom>.module.css`              |
| La vitesse du globe, l'inclinaison      | `VITESSE_BASE`, `INCLINAISON` dans `components/Globe/Globe.js` |
| La protection de /admin                 | `proxy.js`, `lib/securite.js`, `lib/limite.js`   |
| L'envoi des e-mails                     | `app/api/contact/route.js`                       |

Les pages sont dans `app/` et lisent les fichiers `data/`. Les composants sont à la racine, dans `components/`,
un dossier par composant (JS + CSS Module).

## Formulaires envoyés par e-mail

Trois formulaires (contact, bénévolat, appels) arrivent dans la boîte e-mail de l'OIJD.
Le site ne garde aucun message : tout part par e-mail.

**Réglage avec Gmail** (le plus simple) :

1. Utilisez un compte Gmail dédié au site (par exemple `oijd.site@gmail.com`).
2. Activez la validation en deux étapes sur ce compte (myaccount.google.com, Sécurité).
3. Créez un « mot de passe d'application » (même page, recherche « Mots de passe des applications »). Google donne 16 lettres.
4. Dans `.env.local` (et dans Vercel, *Settings > Environment Variables*) :
   - `SMTP_USER` = l'adresse Gmail
   - `SMTP_PASSWORD` = les 16 lettres
   - `MAIL_TO` = l'adresse qui doit recevoir les messages (par exemple `contact@oijd-civ.org`)
5. Relancez `npm run dev`, remplissez le formulaire de `/contact` : le message doit arriver.

Un autre fournisseur (Outlook, hébergeur de l'OIJD) marche aussi : changez `SMTP_HOST` et `SMTP_PORT`.
Tant que les variables sont absentes, le formulaire affiche un message invitant à écrire directement par e-mail.

Protections intégrées : vérification de l'origine, champ piège contre les robots, 5 envois maximum
par adresse IP toutes les 10 minutes, validation de chaque champ côté serveur, e-mail en texte brut.

## Ajouter une page

1. Créez `app/ma-page/page.js` (copiez `app/actualites/page.js`).
2. Ajoutez le lien dans `data/site.js`.

## Publier une actualité

1. Allez sur `/admin` (identifiant et mot de passe demandés).
2. Remplissez le formulaire : l'actualité s'affiche sur votre navigateur.
3. Copiez le texte généré en bas de page dans `data/actualites.js`, puis déployez.

Limite connue : sans base de données, ce qui est ajouté dans `/admin` n'est visible que par vous
tant que le texte n'est pas collé dans `data/actualites.js`. Le site définitif devra avoir une vraie base de données.

## Animations et 3D

- **Globe** (`components/Globe`) : dessiné à la main sur un `<canvas>`, sans librairie.
- **Parcours** (`components/Parcours`) : l'écran reste collé pendant que le défilement fait tourner le globe, glisser les mots géants et monter les fonds en biais. Textes dans `data/parcours.js`.
- **Carrousel en anneau** (`components/Carrousel3D`) : cartes en 3D CSS, alimentées par `data/departements.js`.
- **Hero** (`components/Hero`) : titre qui monte mot par mot, formes qui suivent la souris.
- **Reveal** (`components/Reveal`) : entourez un bloc de `<Reveal>...</Reveal>` pour qu'il se redresse en entrant dans l'écran.
- Tout est coupé automatiquement pour les visiteurs qui ont demandé « réduire les animations ».

## Icônes

Librairie [react-icons](https://react-icons.github.io/react-icons/), famille Feather (`Fi...`).
Pour changer l'icône d'un département, mettez le nom (ex. `FiGlobe`) dans `data/departements.js`.

## Règles de code (pour tout le monde)

- Une propriété CSS par ligne, jamais `main { color: red; size: 23px; }` sur une seule ligne.
- Un composant = un dossier dans `components/`.
- Textes et contenus dans `data/`, jamais en dur dans les composants.
- Pas de thème sombre, pas d'effets inutiles : sobre et lisible.

## Sécurité (à ne pas casser)

- `/admin` est protégé par `proxy.js` (Next.js 16) : identifiants dans `ADMIN_USER` et `ADMIN_PASSWORD`
  (variables d'environnement Vercel, **jamais dans le code**). Sans elles, l'admin reste fermé.
  Avec Next.js 15 ou moins, renommez `proxy.js` en `middleware.js` et la fonction `proxy` en `middleware`.
- `/admin` bloque une adresse IP après 5 mauvais mots de passe (15 minutes). Pour une protection
  complète, ajoutez aussi une règle de rate limit dans Vercel Firewall sur `/admin`.
- Le mot de passe admin doit faire au moins 16 caractères.
- `next.config.mjs` ajoute des en-têtes de sécurité (CSP, anti-clickjacking, HTTPS forcé…).
- Ne mettez jamais `dangerouslySetInnerHTML` : React protège déjà contre l'injection de code.
- Ne mettez aucun secret dans un fichier commité. Lancez `npm audit` avant chaque déploiement.
- Les liens externes doivent avoir `rel="noopener noreferrer"`.

## Déploiement

Poussez sur GitHub, importez le dépôt dans Vercel, ajoutez dans *Settings > Environment Variables* :
`ADMIN_USER`, `ADMIN_PASSWORD`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `MAIL_TO`.