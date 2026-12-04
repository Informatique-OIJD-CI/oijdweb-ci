// Contenus des effets 3D de l'accueil (anneau de photos, chapitres, chiffres).
// Modifiez les textes ici : aucun texte n'est écrit dans les composants.
// Les photos sont dans public/images/ (chemin commençant par /images/).
// Les textes ci-dessous sont PROVISOIRES : à faire valider par le bureau.

// Anneau de photos qui tourne pendant le défilement.
export const anneau = {
  titre: 'La diplomatie en images',
  intro: 'Faites défiler : l’anneau tourne et présente la vie de l’OIJD.',
  motGeant: 'DIPLOMATIE',
  photos: [
    { src: '/images/groupe-jeunes.webp', alt: 'Groupe de jeunes de l’OIJD réunis devant la bannière de l’organisation', legende: 'Une jeunesse réunie' },
    { src: '/images/conference-puissance.webp', alt: 'Panel de conférence sur l’image d’une nation', legende: 'Conférences et débats' },
    { src: '/images/simulation-diplomatique.webp', alt: 'Participants tenant des plaques de pays lors d’une simulation diplomatique', legende: 'Simulations diplomatiques' },
    { src: '/images/signature-accord.webp', alt: 'Poignée de main lors de la signature d’un accord devant les drapeaux', legende: 'Accords et partenariats' },
    { src: '/images/fabrique-diplomatie.webp', alt: 'Participants devant le panneau de La Fabrique Diplomatie', legende: 'La Fabrique Diplomatie' },
    { src: '/images/atelier-formation.webp', alt: 'Atelier de formation avec des jeunes autour d’une table', legende: 'Ateliers de formation' },
    { src: '/images/semaine-zlecaf.webp', alt: 'Quatre membres de l’OIJD devant le panneau de la Semaine de la ZLECAf', legende: 'Semaine de la ZLECAf' },
    { src: '/images/rencontre-groupe.webp', alt: 'Groupe de jeunes assis lors d’une rencontre', legende: 'Rencontres entre membres' },
  ],
}

// Chapitres : le fond change de couleur quand on défile.
// theme : "orange", "vert" ou "blanc".
export const chapitres = {
  titre: 'Trois engagements',
  chapitres: [
    {
      numero: '01',
      theme: 'orange',
      titre: 'Se former',
      texte: 'Leadership, négociation et relations internationales : des ateliers pour préparer la relève diplomatique.',
      lien: '/evenements',
      texteLien: 'Voir les événements',
      photo: { src: '/images/atelier-formation.webp', alt: 'Atelier de formation avec des jeunes autour d’une table' },
    },
    {
      numero: '02',
      theme: 'vert',
      titre: 'Dialoguer',
      texte: 'Simulations, conférences et débats pour promouvoir la culture de la paix et du vivre-ensemble.',
      lien: '/departements',
      texteLien: 'Découvrir les départements',
      photo: { src: '/images/simulation-diplomatique.webp', alt: 'Participants tenant des plaques de pays lors d’une simulation diplomatique' },
    },
    {
      numero: '03',
      theme: 'blanc',
      titre: 'Coopérer',
      texte: 'Des partenariats avec les institutions, les ONG et les organisations internationales.',
      lien: '/appels-doffres',
      texteLien: 'Voir les appels',
      photo: { src: '/images/signature-accord.webp', alt: 'Poignée de main lors de la signature d’un accord devant les drapeaux' },
    },
  ],
}
