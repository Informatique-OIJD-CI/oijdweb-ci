# Site OIJD, Section CIV (version provisoire)

Site Next.js 16 (App Router) en attendant le site définitif.
Du React, des CSS Modules et des fichiers de données : pas de TypeScript, pas de librairie compliquée.

## Démarrer

Prérequis : Node.js 20.9 ou plus récent (exigé par Next.js 16).

```bash
npm install
cp .env.example .env.local   # puis changez le mot de passe admin
npm run dev                  # http://localhost:3000
```

## Où modifier quoi ?

| Je veux changer…                         | Fichier                              |
|------------------------------------------|--------------------------------------|
| Nom, slogan, email, menu                 | `data/site.js`                       |
| Photos du carrousel, chiffres, piliers, partenaires, mot du président | `data/accueil.js` |
| La liste des photos du site              | `data/images.js` (fichiers dans `public/images/`) |
| Les 14 départements (cartes 3D)          | `data/departements.js`               |
| Membres du bureau et bureaux             | `data/membres.js`                    |
| Actualités                               | `data/actualites.js` (ou `/admin`)   |
| Événements                               | `data/evenements.js`                 |
| Appels d'offres, missions de bénévolat   | `data/appels.js`                     |
| Couleurs, espacements                    | `app/globals.css` (variables en haut) |
| Le look d'un composant                   | `components/<Nom>/<Nom>.module.css`  |

Les pages (`app/`) lisent les fichiers `data/`. Les composants sont à la racine, dans `components/`,
un dossier par composant (JS + CSS Module). Il n'y a aucun composant dans `app/`.

## Ajouter une photo

1. Déposez le fichier (de préférence `.webp`, 2000 px de large max) dans `public/images/`.
2. Ajoutez une ligne dans `data/images.js` avec une clé, le chemin et une description (`alt`).
3. Utilisez la clé ailleurs : `image: 'ma-cle'` dans `data/actualites.js`, `data/evenements.js`, etc.
   Pour le carrousel d'accueil, ajoutez une ligne dans `diapositives` de `data/accueil.js`.

## Publier une actualité

1. Allez sur `/admin` (identifiant et mot de passe demandés).
2. Remplissez le formulaire : l'actualité s'affiche sur votre navigateur.
3. Copiez le texte généré en bas de page dans `data/actualites.js`, puis déployez.

Limite connue : sans base de données, ce qui est ajouté dans `/admin` n'est visible que par vous
tant que le texte n'est pas collé dans `data/actualites.js`. Le site définitif aura une vraie base de données.

## Icônes

[react-icons](https://react-icons.github.io/react-icons/), famille Feather (`Fi...`).
Pour changer l'icône d'un département : mettez le nom (ex. `FiGlobe`) dans `data/departements.js`.

## Règles de code (pour tout le monde)

- Une propriété CSS par ligne, jamais `main { color: red; size: 23px; }` sur une seule ligne.
- Un composant = un dossier dans `components/`.
- Textes et contenus dans `data/`, jamais en dur dans les composants.
- Pas de thème sombre, pas d'effet inutile : sobre et lisible.
- Toujours un texte `alt` sur les photos (accessibilité).

## Sécurité (à ne pas casser)

- `/admin` est protégé par `proxy.js` (nom utilisé par Next.js 16 à la place de `middleware.js`) :
  identifiants dans `ADMIN_USER` et `ADMIN_PASSWORD`
  (variables d'environnement Vercel, **jamais dans le code**). Sans elles, l'admin reste fermé.
- `next.config.js` ajoute des en-têtes de sécurité (CSP, anti-clickjacking, HTTPS forcé…).
- Ne mettez jamais `dangerouslySetInnerHTML` : React protège déjà contre l'injection de code.
- Aucun secret dans un fichier commité. Lancez `npm audit` avant chaque déploiement.
- Les liens externes doivent avoir `rel="noopener noreferrer"`.

## Déploiement

Poussez sur GitHub, importez le dépôt dans Vercel, ajoutez `ADMIN_USER` et `ADMIN_PASSWORD`
dans *Settings > Environment Variables*.