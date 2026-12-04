# Correctifs OIJD : mobile de l'accueil + effets 3D

Ce dossier est calqué sur la racine de votre projet (`oijd/`). Copiez-le par-dessus : chaque fichier va à son emplacement, en **remplaçant** l'ancien quand il existe.

## Arbre : où va chaque fichier

```
oijd/
├── app/
│   ├── globals.css                       REMPLACER  (+ main overflow-x: clip, --haut-entete, --vert-clair)
│   ├── page.js                           REMPLACER  (ajoute Compteur, Cylindre3D, Chapitres)
│   ├── accueil.module.css                REMPLACER  (liserés retirés)
│   ├── a-propos/apropos.module.css       REMPLACER  (liseré retiré)
│   ├── appels-doffres/appels.module.css  REMPLACER  (liseré retiré)
│   ├── appels-doffres/page.js            REMPLACER  (pastille Ouvert/Clos)
│   ├── bureau/bureau.module.css          REMPLACER  (liseré retiré)
│   └── contact/contact.module.css        REMPLACER  (liseré retiré)
├── components/
│   ├── AdminForm/AdminForm.module.css    REMPLACER
│   ├── Chapitres/                        CRÉER      (Chapitres.js, Chapitres.module.css)
│   ├── Compteur/                         CRÉER      (Compteur.js, Compteur.module.css)
│   ├── Cylindre3D/                       CRÉER      (Cylindre3D.js, Cylindre3D.module.css)
│   ├── EventList/EventList.module.css    REMPLACER
│   ├── FlipCard/FlipCard.module.css      REMPLACER  (survol seulement avec une souris)
│   ├── Footer/Footer.js                  REMPLACER  (emblème ; LienAdmin conservé)
│   ├── Footer/Footer.module.css          REMPLACER
│   ├── Formulaire/Formulaire.module.css  REMPLACER  (liserés retirés)
│   ├── Header/Header.js                  REMPLACER  (emblème lisible en petit)
│   ├── HeroCarousel/HeroCarousel.module.css  REMPLACER  (bannière non rognée sur téléphone)
│   ├── NewsCoverflow/NewsCoverflow.js        REMPLACER  (glissement au doigt)
│   ├── NewsCoverflow/NewsCoverflow.module.css REMPLACER (cartes empilées sur téléphone)
│   └── SectionTitle/SectionTitle.module.css  REMPLACER  (liseré retiré)
├── data/
│   └── immersion.js                      CRÉER      (textes et photos des effets 3D)
├── lib/
│   └── useMouvementReduit.js             CRÉER
└── public/
    └── logo-emblem.png                   CRÉER
```

Non touchés : `layout.js`, `proxy.js`, `next.config.mjs`, `GlobeScroll`, `SmoothScroll`, `app/api/contact`, `lib/securite.js`, `lib/limite.js`, `lib/notifier.js`, `lib/envois.js`.

## Ce qui causait les problèmes mobiles

Votre dossier contenait d'anciennes versions de plusieurs fichiers :
- carrousel d'actualités à hauteur fixe de 520 px, avec des cartes inclinées qui dépassaient de l'écran
- aucun `overflow-x: clip` sur `main` : une seule carte inclinée crée un défilement horizontal
- cartes qui se retournent et restent « collées » au toucher (survol sans souris)
- bannière rognée et liserés latéraux

## Fichiers à supprimer (aucun import trouvé dans le projet)

Vérifiez avec une recherche de leur nom avant de supprimer, puis supprimez :

```
components/Hero/            components/Carrousel3D/     components/Parcours/
components/Globe/           components/TopBar/
data/reseau.js              data/parcours.js            data/activites.js
data/partenaires.js
```

`components/Globe/` ne servait qu'à `Hero` et `Parcours`. `data/landMask.js` et `data/globe.js` restent : `GlobeScroll` les utilise.

## Ordre de l'accueil après correctifs

Bannière, chiffres animés, Qui sommes-nous, anneau de photos 3D, globe, actualités, événements, chapitres en couleur, appels, départements, mot du président, partenaires, bande finale.

Pour retirer un effet : supprimez la ligne `<Cylindre3D />` ou `<Chapitres />` dans `app/page.js`.

## Modifier les contenus des effets

| Je veux changer | Où |
|---|---|
| Photos, légendes et mot géant de l'anneau | data/immersion.js, bloc `anneau` |
| Titres, textes, liens, couleurs des chapitres | data/immersion.js, bloc `chapitres` |
| Étapes et textes du globe | data/globe.js |
| Longueur du défilement des scènes | `height` de `.scene` dans les .module.css |

Les textes des chapitres sont provisoires : à faire valider.
