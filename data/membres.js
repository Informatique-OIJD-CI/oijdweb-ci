// data/membres.js — Nouveau bureau OIJD - Section CIV
// Photos : /public/images/bureau/<photo>.webp (640x800, ratio 4:5)

// L'ordre des clés = l'ordre hiérarchique affiché sur la page
export const niveaux = {
  presidence: "Présidence",
  secretariat: "Secrétariat & Cabinet",
  direction: "Directions",
};

// Implantations (source : site oijd-civ.netlify.app)
export const bureaux = [
  { ville: "Abidjan", pays: "Côte d'Ivoire", role: "Siège national, Université Ephrata, Cocody Riviera Faya" },
  { ville: "Bouaké", pays: "Côte d'Ivoire", role: "Ambassade régionale" },
  { ville: "Bondoukou", pays: "Côte d'Ivoire", role: "Ambassade régionale" },
  { ville: "Yamoussoukro", pays: "Côte d'Ivoire", role: "Ambassade régionale" },
  { ville: "Korhogo", pays: "Côte d'Ivoire", role: "Ambassade régionale" },
];

export const membres = [
  {
    id: "abdoul-amid-gnelbin",
    nom: "Abdoul-Amid Gnelbin",
    fonction: "Président de l'Organisation Internationale de la Jeunesse Diplomatique",
    niveau: "presidence",
    photo: "/images/bureau/abdoul-amid-gnelbin.webp",
  },
  {
    id: "montherson-fredy-abolou",
    nom: "Montherson Fredy Abolou",
    fonction: "Président de l'OIJD - Section Côte d'Ivoire",
    niveau: "presidence",
    photo: "/images/bureau/montherson-fredy-abolou.webp",
  },
  {
    id: "aya-asena-koffi",
    nom: "Aya Asena Koffi",
    fonction: "Secrétaire Générale",
    niveau: "secretariat",
    photo: "/images/bureau/aya-asena-koffi.webp",
  },
  {
    id: "sharone-zele",
    nom: "Sharone Zele",
    fonction: "Cheffe de Cabinet adjointe",
    niveau: "secretariat",
    photo: "/images/bureau/sharone-zele.webp",
  },
  {
    id: "mondezir-pehi",
    nom: "Mondezir Pehi",
    fonction: "Directeur RI et Expansion",
    niveau: "direction",
    photo: "/images/bureau/mondezir-pehi.webp",
  },
  {
    id: "anderson-kourouma",
    nom: "Anderson Kourouma",
    fonction: "Directeur des Finances",
    niveau: "direction",
    photo: "/images/bureau/anderson-kourouma.webp",
  },
  {
    id: "carelle-bahou",
    nom: "Carelle Bahou",
    fonction: "Directrice Ressources Humaines",
    niveau: "direction",
    photo: "/images/bureau/carelle-bahou.webp",
  },
  {
    id: "samira-toure",
    nom: "Samira Touré",
    fonction: "Directrice Partenariat",
    niveau: "direction",
    photo: "/images/bureau/samira-toure.webp",
  },
  {
    id: "andrea-bally",
    nom: "Andrea Bally",
    fonction: "Projets et Innovation Diplomatique",
    niveau: "direction",
    photo: "/images/bureau/andrea-bally.webp",
  },
  {
    id: "bryan-womblegnon",
    nom: "Bryan Womblegnon",
    fonction: "Directeur Protocole",
    niveau: "direction",
    photo: "/images/bureau/bryan-womblegnon.webp",
  },
  {
    id: "jason-yao",
    nom: "Jason Yao",
    fonction: "Directeur Communication & Information",
    niveau: "direction",
    photo: "/images/bureau/jason-yao.webp",
  },
];

export const parNiveau = (niveau) => membres.filter((m) => m.niveau === niveau);