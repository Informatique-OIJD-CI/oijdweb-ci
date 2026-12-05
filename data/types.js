// Types d'actualités. Chaque type a SON formulaire (clé de data/formulaires.js)
// et SA couleur. Pour ajouter un type : copiez un bloc, changez la clé, puis
// utilisez cette clé dans le champ "type" d'une actualité (data/actualites.js).
import { FiBookOpen, FiCalendar, FiFileText, FiFlag, FiGlobe, FiHeart, FiUserPlus } from 'react-icons/fi'

export const typesActu = {
  'appel-offres': {
    label: 'Appel d’offres',
    court: 'Appels',
    icone: FiFileText,
    teinte: '#ff7a00',
    texteSur: '#063d20',
    formulaire: 'reponse_appel',
    bouton: 'Répondre à l’appel',
    titreFormulaire: 'Répondre à cet appel',
    intro: 'Consultations, appels à projets et opportunités ouvertes.',
  },
  recrutement: {
    label: 'Recrutement',
    court: 'Recrutement',
    icone: FiUserPlus,
    teinte: '#009a44',
    texteSur: '#ffffff',
    formulaire: 'recrutement',
    bouton: 'Postuler',
    titreFormulaire: 'Postuler à cette offre',
    intro: 'Postes et missions à pourvoir au sein de la section.',
  },
  benevolat: {
    label: 'Bénévolat',
    court: 'Bénévolat',
    icone: FiHeart,
    teinte: '#d96400',
    texteSur: '#ffffff',
    formulaire: 'benevolat',
    bouton: 'Devenir bénévole',
    titreFormulaire: 'Proposer mon aide',
    intro: 'Donnez du temps et des compétences à la jeunesse diplomatique.',
  },
  formation: {
    label: 'Formation',
    court: 'Formation',
    icone: FiBookOpen,
    teinte: '#00692f',
    texteSur: '#ffffff',
    formulaire: 'inscription',
    bouton: 'M’inscrire',
    titreFormulaire: 'M’inscrire à cette formation',
    intro: 'Ateliers, simulations et programmes de leadership.',
  },
  evenement: {
    label: 'Événement',
    court: 'Événements',
    icone: FiCalendar,
    teinte: '#ff7a00',
    texteSur: '#063d20',
    formulaire: 'inscription',
    bouton: 'Réserver ma place',
    titreFormulaire: 'Réserver ma place',
    intro: 'Conférences, rencontres et semaines thématiques.',
  },
  partenariat: {
    label: 'Partenariat',
    court: 'Partenariats',
    icone: FiGlobe,
    teinte: '#063d20',
    texteSur: '#ffffff',
    formulaire: 'partenariat',
    bouton: 'Proposer un partenariat',
    titreFormulaire: 'Proposer un partenariat',
    intro: 'Accords, coopérations et projets communs.',
  },
  institutionnel: {
    label: 'Institutionnel',
    court: 'Institutionnel',
    icone: FiFlag,
    teinte: '#4d5f54',
    texteSur: '#ffffff',
    formulaire: 'contact',
    bouton: 'Nous écrire',
    titreFormulaire: 'Nous écrire à ce sujet',
    intro: 'La vie de l’organisation.',
  },
}

export const ordreTypes = Object.keys(typesActu)

// Retrouve le type d'une actualité. Les anciennes actualités (sans "type")
// sont reconnues d'après leur "categorie".
const ANCIENNES = {
  institutionnel: 'institutionnel',
  événement: 'evenement',
  conférence: 'evenement',
  formation: 'formation',
  partenariat: 'partenariat',
  appels: 'appel-offres',
}

export function typeDe(actu) {
  if (actu?.type && Object.hasOwn(typesActu, actu.type)) return actu.type
  return ANCIENNES[String(actu?.categorie || '').toLowerCase()] || 'institutionnel'
}

// Vrai si l'actualité est fermée (statut "clos" ou date limite dépassée).
export function estClose(actu, maintenant = new Date()) {
  if (actu?.statut === 'clos') return true
  if (!actu?.limite) return false
  const fin = new Date(`${actu.limite}T23:59:59`)
  return !Number.isNaN(fin.getTime()) && fin < maintenant
}
