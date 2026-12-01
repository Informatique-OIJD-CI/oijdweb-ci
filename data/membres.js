// Bureau exécutif de l'OIJD, Section CIV (source : site officiel).
// Pour ajouter quelqu'un : copiez une ligne { nom, poste, mission } dans le bon groupe.
export const groupes = [
  {
    titre: 'Présidence',
    intro: '',
    membres: [{ nom: 'ABDOUL-AMID GNELBIN', poste: 'Président', mission: 'Président de l’OIJD, Section CIV.' }],
  },
  {
    titre: 'Vice-présidents',
    intro: 'Membres du bureau chargés de piloter les grands axes stratégiques de l’organisation.',
    membres: [
      { nom: 'ABOLOU FREDY', poste: '1er Vice-Président', mission: 'Chargé de l’Administration et de la coordination générale.' },
      { nom: 'N’GUESSAN AFFRA', poste: '2e Vice-Présidente', mission: 'Chargée du Leadership féminin et de l’Égalité des chances.' },
      { nom: 'DIOMANDE EDEN', poste: '3e Vice-Présidente', mission: 'Chargée de l’inclusion, de la Vie associative et du Bien-être des membres.' },
      { nom: 'TOURÉ NOURA', poste: '4e Vice-Présidente', mission: 'Chargée de la Diaspora et de l’Engagement bénévole.' },
    ],
  },
  {
    titre: 'Directeurs',
    intro: 'Responsables de l’exécution opérationnelle des programmes et des domaines d’action de l’OIJD.',
    membres: [
      { nom: 'KONÉ SIDICK', poste: 'Directeur Financier', mission: '' },
      { nom: 'BAILLY ANDREA', poste: 'Directrice Projets et Innovation Diplomatique', mission: '' },
      { nom: 'WOMBLEGNON BRYAN', poste: 'Directeur Protocole', mission: '' },
      { nom: 'PEHI MONDEZIR', poste: 'Directeur RI et Expansion', mission: '' },
      { nom: 'YAO JASON', poste: 'Directeur Communication et Informatique', mission: '' },
      { nom: 'TOURÉ SAMIRA', poste: 'Directrice Partenariats', mission: '' },
      { nom: 'KOUASSI MARIE', poste: 'Directrice Ressources humaines', mission: '' },
    ],
  },
]

export const bureaux = [{ ville: 'Abidjan', pays: "Côte d'Ivoire", role: 'Siège de la Section CIV' }]