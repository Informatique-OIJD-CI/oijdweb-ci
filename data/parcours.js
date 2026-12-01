// Les chapitres du parcours de l'accueil (le globe reste au centre, l'écran change au défilement).
// Textes issus des missions officielles de l'OIJD, Section CIV.
// teinte : 'blanc', 'vert' ou 'doux' (fond de l'écran)
// cote   : 'gauche' ou 'droite' (côté du texte ; le globe se place de l'autre côté)
// zoom   : taille du globe (entre 0.7 et 1)
export const chapitres = [
  {
    id: 'former',
    mot: 'Former',
    titre: 'Former la relève diplomatique',
    texte: 'Renforcer les capacités des jeunes en diplomatie, leadership et relations internationales.',
    lien: '/departements',
    libelle: 'Voir nos départements',
    teinte: 'blanc',
    cote: 'gauche',
    zoom: 0.85,
  },
  {
    id: 'paix',
    mot: 'Paix',
    titre: 'Promouvoir la paix et le dialogue',
    texte: 'Encourager la culture de la paix, la médiation et le vivre-ensemble.',
    lien: '/a-propos',
    libelle: 'Découvrir l’OIJD',
    teinte: 'vert',
    cote: 'droite',
    zoom: 0.85,
  },
  {
    id: 'accompagner',
    mot: 'Agir',
    titre: 'Accompagner les initiatives jeunes',
    texte: 'Soutenir les projets, appels et programmes portés par la jeunesse engagée.',
    lien: '/appels-doffres',
    libelle: 'Voir les opportunités',
    teinte: 'doux',
    cote: 'gauche',
    zoom: 1,
  },
  {
    id: 'cooperer',
    mot: 'Coopérer',
    titre: 'Développer la coopération',
    texte: 'Tisser des partenariats avec les institutions, ONG et organisations internationales.',
    lien: '/contact',
    libelle: 'Nous contacter',
    teinte: 'vert',
    cote: 'droite',
    zoom: 0.85,
  },
]