// Informations générales du site (source : site officiel oijd.vercel.app).
// Modifiez ici le texte, pas dans les composants.
export const site = {
  nom: 'OIJD',
  section: 'Section Côte d’Ivoire',
  sectionCourte: 'Section CIV',
  nomComplet: 'Organisation Internationale de la Jeunesse Diplomatique',
  accroche: 'Jeunesse, diplomatie et engagement pour un avenir responsable.',
  slogan:
    'L’Organisation Internationale de la Jeunesse Diplomatique, Section CIV, fédère une jeunesse engagée pour la coopération, le leadership responsable et l’ouverture internationale.',
  email: 'contact@oijd-civ.org',
  telephone: '+225 27 00 00 00 00', // numéro affiché sur le site actuel : à vérifier
  adresse: 'Abidjan, Côte d’Ivoire',
}

export const navigation = [
  { label: 'Accueil', href: '/' },
  { label: 'À propos', href: '/a-propos' },
  { label: 'Départements', href: '/departements' },
  { label: 'Bureau', href: '/bureau' },
  { label: 'Actualités', href: '/actualites' },
  { label: 'Opportunités', href: '/appels-doffres' },
  { label: 'Contact', href: '/contact' },
]

// Colonne « Opportunités » du pied de page.
export const liensOpportunites = [
  { label: 'Appels et opportunités', href: '/appels-doffres' },
  { label: 'Devenir bénévole', href: '/benevolat' },
  { label: 'Nous contacter', href: '/contact' },
]

// Chiffres affichés sous le bandeau d'accueil (les deux autres sont calculés automatiquement).
export const chiffresCles = [{ valeur: '200+', libelle: 'jeunes réunis lors du Forum 2026' }]