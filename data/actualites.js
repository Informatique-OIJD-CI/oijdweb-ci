// Pour publier une actualité : ajoutez un objet EN HAUT de la liste.
// "type" = clé de data/types.js (appel-offres, recrutement, benevolat, formation,
//          evenement, partenariat, institutionnel). Le type choisit le formulaire.
// "limite" (facultatif) = date limite AAAA-MM-JJ : après cette date, le formulaire se ferme.
// "statut" (facultatif) = 'clos' pour fermer à la main.
// "image" = clé de data/images.js. "contenu" = paragraphes de la page détail.
// (La page /admin génère le texte à coller ici.)
export const actualites = [
  {
    id: 'recrutement-communication',
    type: 'recrutement',
    titre: 'Recrutement : responsable communication de la section',
    categorie: 'Recrutement',
    date: '2026-12-02',
    limite: '2026-12-31',
    image: 'rencontre',
    resume: 'La section recherche une personne pour piloter sa communication et ses réseaux.',
    contenu: [
      'Texte provisoire à valider : l’OIJD Côte d’Ivoire recrute un(e) responsable de la communication.',
      'Missions, profil recherché et durée : à compléter par le bureau.',
    ],
  },
  {
    id: 'appel-benevoles-evenements',
    type: 'benevolat',
    titre: 'Appel à bénévoles pour nos prochains événements',
    categorie: 'Bénévolat',
    date: '2026-12-01',
    image: 'fabrique',
    resume: 'Accueil, protocole, logistique, photo : rejoignez l’équipe qui fait vivre nos rencontres.',
    contenu: [
      'Texte provisoire à valider : nous cherchons des bénévoles pour l’accueil, le protocole et la logistique.',
      'Disponibilités et missions détaillées : à compléter par le bureau.',
    ],
  },
  {
    id: 'appel-projets-jeunesse',
    type: 'appel-offres',
    titre: 'Appel à projets jeunesse, diplomatie et coopération',
    categorie: 'Appel d’offres',
    date: '2026-11-28',
    image: 'accord',
    resume: 'Soutien aux projets portés par la jeunesse en faveur de la paix et de la coopération.',
    contenu: [
      'Texte provisoire à valider : critères d’éligibilité, budget et calendrier de l’appel.',
      'Le dossier se dépose via le formulaire de cette page.',
    ],
  },
  {
    id: 'un-an-d-engagement',
    type: 'institutionnel',
    titre: 'L’OIJD Côte d’Ivoire célèbre un an d’engagement',
    categorie: 'Institutionnel',
    date: '2026-08-24',
    image: 'anniversaire',
    resume: 'Une année d’actions, de rencontres et de formations au service de la jeunesse diplomatique.',
    contenu: ['Texte à compléter : bilan de la première année de la section.'],
  },
  {
    id: 'semaine-zlecaf',
    type: 'evenement',
    titre: 'Présence à la Semaine de la ZLECAf',
    categorie: 'Événement',
    date: '2026-11-30',
    image: 'zlecaf',
    resume: 'Des membres de l’OIJD suivent les échanges sur l’intégration économique africaine.',
    contenu: ['Texte à compléter : programme et enseignements de la semaine.'],
  },
  {
    id: 'image-d-une-nation',
    type: 'evenement',
    titre: 'Conférence : l’image d’une nation, instrument de puissance ?',
    categorie: 'Conférence',
    date: '2026-11-15',
    image: 'conference',
    resume: 'Un panel d’experts débat de l’influence et de l’image des États.',
    contenu: ['Texte à compléter : intervenants et idées fortes.'],
  },
  {
    id: 'signature-accord',
    type: 'partenariat',
    titre: 'Signature d’un accord de coopération',
    categorie: 'Partenariat',
    date: '2026-10-20',
    image: 'accord',
    resume: 'Un nouvel accord pour renforcer l’action de l’OIJD sur le terrain.',
    contenu: ['Texte à compléter : partenaire et objectifs de l’accord.'],
  },
  {
    id: 'simulation-diplomatique',
    type: 'formation',
    titre: 'Simulation diplomatique : les jeunes prennent la place des États',
    categorie: 'Formation',
    date: '2026-10-05',
    image: 'simulation',
    resume: 'Négociation, représentation d’un pays, prise de parole : une mise en situation complète.',
    contenu: ['Texte à compléter : déroulé de la simulation.'],
  },
]