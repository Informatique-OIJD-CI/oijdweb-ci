// Appels et opportunités (source : site officiel).
// statut : 'ouvert', 'resultats' ou 'clos'.
// "lien" est une page du site : '/benevolat', ou '/appels-doffres#question'
// pour aller au formulaire en bas de la page des appels.
export const appelsOffres = [
  {
    id: 'volontaires-2026',
    titre: 'Appel à candidatures : volontaires OIJD 2026',
    type: 'Volontariat',
    departement: 'Ressources humaines',
    statut: 'ouvert',
    resume: 'Rejoignez les volontaires de l’OIJD et engagez-vous au service de la jeunesse diplomatique.',
    action: 'M’engager',
    lien: '/benevolat',
  },
  {
    id: 'appel-projets-jeunesse',
    titre: 'Appel à projets jeunesse, diplomatie et coopération',
    type: 'Appel à projets',
    departement: 'Projets et programmes',
    statut: 'ouvert',
    resume: 'Soutien aux projets portés par la jeunesse en faveur de la diplomatie, de la paix et de la coopération.',
    action: 'Soumettre un projet',
    lien: '/appels-doffres#question',
  },
  {
    id: 'formation-leadership',
    titre: 'Programme de formation au leadership diplomatique',
    type: 'Programme de formation',
    departement: 'Formation et renforcement des capacités',
    statut: 'ouvert',
    resume: 'Un programme intensif pour former la relève diplomatique : leadership, négociation et relations internationales.',
    action: 'S’inscrire',
    lien: '/appels-doffres#question',
  },
  {
    id: 'appel-offres-communication',
    titre: 'Appel d’offres : prestation de communication et production de contenus',
    type: 'Appel d’offres',
    departement: 'Communication',
    statut: 'ouvert',
    resume: 'Sélection d’un prestataire pour la communication digitale et la production de contenus de l’OIJD.',
    action: 'Déposer une offre',
    lien: '/appels-doffres#question',
  },
  {
    id: 'concours-jeune-diplomate',
    titre: 'Concours du jeune diplomate de l’année',
    type: 'Concours',
    departement: 'Communication',
    statut: 'resultats',
    resume: 'Un concours pour distinguer les jeunes qui s’illustrent par leur engagement diplomatique.',
    action: 'Voir les détails',
    lien: '/appels-doffres#question',
  },
]