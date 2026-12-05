// Les trois formulaires du site. Pour ajouter ou retirer un champ, modifiez la liste "champs".
// Le même fichier sert au navigateur (affichage) et au serveur (vérification), donc rien d'autre à changer.
// type d'un champ : 'text', 'email', 'tel', 'textarea' ou 'select' (avec "options").
import { appelsOffres } from '@/data/appels'
import { departements } from '@/data/departements'

export const formulaires = {
  adhesion: {
    objet: 'Demande d’adhésion',
    bouton: 'Demander l’adhésion',
    succes: 'Bienvenue ! Votre demande d’adhésion est bien partie. Le bureau vous répondra par e-mail.',
    champs: [
      { nom: 'nom', label: 'Nom complet', type: 'text', requis: true, max: 100, auto: 'name' },
      { nom: 'email', label: 'Adresse e-mail', type: 'email', requis: true, max: 120, auto: 'email' },
      { nom: 'telephone', label: 'Téléphone (WhatsApp)', type: 'tel', requis: true, max: 30, auto: 'tel' },
      { nom: 'ville', label: 'Ville de résidence', type: 'text', requis: true, max: 80 },
      { nom: 'sujet', label: 'Votre situation', type: 'select', requis: true, options: ['Étudiant(e)', 'Jeune professionnel(le)', 'Passionné(e) de relations internationales', 'Autre'] },
      { nom: 'organisation', label: 'Établissement ou organisation', type: 'text', requis: false, max: 120, auto: 'organization' },
      { nom: 'message', label: 'Pourquoi rejoindre l’OIJD-CIV ?', type: 'textarea', requis: true, max: 1500 },
    ],
  },

  contact: {
    objet: 'Nouveau message de contact',
    bouton: 'Envoyer le message',
    succes: 'Merci, votre message a bien été envoyé. Nous vous répondrons dès que possible.',
    champs: [
      { nom: 'nom', label: 'Nom complet', type: 'text', requis: true, max: 100, auto: 'name' },
      { nom: 'email', label: 'Adresse e-mail', type: 'email', requis: true, max: 120, auto: 'email' },
      { nom: 'telephone', label: 'Téléphone', type: 'tel', requis: false, max: 30, auto: 'tel' },
      {
        nom: 'sujet',
        label: 'Sujet',
        type: 'select',
        requis: true,
        options: ['Information générale', 'Partenariat', 'Presse et médias', 'Adhésion', 'Autre'],
      },
      { nom: 'message', label: 'Votre message', type: 'textarea', requis: true, max: 2000 },
    ],
  },

  benevolat: {
    objet: 'Candidature bénévole',
    bouton: 'Envoyer ma candidature',
    succes: 'Merci pour votre engagement ! Votre candidature a bien été envoyée. Nous reviendrons vers vous.',
    champs: [
      { nom: 'nom', label: 'Nom complet', type: 'text', requis: true, max: 100, auto: 'name' },
      { nom: 'email', label: 'Adresse e-mail', type: 'email', requis: true, max: 120, auto: 'email' },
      { nom: 'telephone', label: 'Téléphone', type: 'tel', requis: false, max: 30, auto: 'tel' },
      { nom: 'ville', label: 'Ville de résidence', type: 'text', requis: true, max: 80 },
      {
        nom: 'domaine',
        label: 'Département qui vous intéresse',
        type: 'select',
        requis: true,
        options: departements.map((d) => d.nom),
      },
      {
        nom: 'disponibilite',
        label: 'Disponibilité',
        type: 'select',
        requis: true,
        options: ['Quelques heures par semaine', 'Les week-ends', 'Pendant les événements seulement', 'À temps plein'],
      },
      { nom: 'message', label: 'Parlez-nous de vous et de votre motivation', type: 'textarea', requis: true, max: 2000 },
    ],
  },

  appel: {
    objet: 'Question ou candidature : appel et opportunité',
    bouton: 'Envoyer',
    succes: 'Merci, votre demande a bien été envoyée. Le département concerné vous répondra.',
    champs: [
      { nom: 'nom', label: 'Nom complet', type: 'text', requis: true, max: 100, auto: 'name' },
      { nom: 'organisation', label: 'Organisation (si vous représentez une structure)', type: 'text', requis: false, max: 120, auto: 'organization' },
      { nom: 'email', label: 'Adresse e-mail', type: 'email', requis: true, max: 120, auto: 'email' },
      {
        nom: 'appel',
        label: 'Appel concerné',
        type: 'select',
        requis: true,
        options: [...appelsOffres.map((a) => a.titre), 'Autre demande'],
      },
      { nom: 'message', label: 'Votre message', type: 'textarea', requis: true, max: 2000 },
    ],
  },

  // --- Formulaires liés aux types d'actualités (voir data/types.js) ---

  reponse_appel: {
    objet: 'Réponse à un appel',
    bouton: 'Envoyer ma réponse',
    succes: 'Merci, votre réponse est bien partie. Le département concerné reviendra vers vous.',
    champs: [
      { nom: 'nom', label: 'Nom complet', type: 'text', requis: true, max: 100, auto: 'name' },
      { nom: 'organisation', label: 'Organisation (si vous représentez une structure)', type: 'text', requis: false, max: 120, auto: 'organization' },
      { nom: 'email', label: 'Adresse e-mail', type: 'email', requis: true, max: 120, auto: 'email' },
      { nom: 'telephone', label: 'Téléphone', type: 'tel', requis: false, max: 30, auto: 'tel' },
      {
        nom: 'sujet',
        label: 'Nature de votre réponse',
        type: 'select',
        requis: true,
        options: ['Candidature', 'Proposition de projet', 'Demande du dossier complet', 'Question'],
      },
      { nom: 'lien', label: 'Lien vers votre dossier (Drive, site…), si vous en avez un', type: 'text', requis: false, max: 200 },
      { nom: 'message', label: 'Votre message', type: 'textarea', requis: true, max: 2000 },
    ],
  },

  recrutement: {
    objet: 'Candidature à une offre',
    bouton: 'Envoyer ma candidature',
    succes: 'Merci, votre candidature est bien partie. Nous vous répondrons après étude des dossiers.',
    champs: [
      { nom: 'nom', label: 'Nom complet', type: 'text', requis: true, max: 100, auto: 'name' },
      { nom: 'email', label: 'Adresse e-mail', type: 'email', requis: true, max: 120, auto: 'email' },
      { nom: 'telephone', label: 'Téléphone', type: 'tel', requis: true, max: 30, auto: 'tel' },
      { nom: 'ville', label: 'Ville de résidence', type: 'text', requis: true, max: 80 },
      {
        nom: 'niveau',
        label: 'Niveau d’études',
        type: 'select',
        requis: true,
        options: ['Baccalauréat', 'Licence', 'Master', 'Doctorat', 'Autre'],
      },
      { nom: 'lien', label: 'Lien vers votre CV (Drive, LinkedIn…)', type: 'text', requis: false, max: 200 },
      { nom: 'message', label: 'Lettre de motivation', type: 'textarea', requis: true, max: 2000 },
    ],
  },

  inscription: {
    objet: 'Inscription',
    bouton: 'Confirmer mon inscription',
    succes: 'Merci, votre inscription est bien partie. Nous vous enverrons les détails par e-mail.',
    champs: [
      { nom: 'nom', label: 'Nom complet', type: 'text', requis: true, max: 100, auto: 'name' },
      { nom: 'email', label: 'Adresse e-mail', type: 'email', requis: true, max: 120, auto: 'email' },
      { nom: 'telephone', label: 'Téléphone', type: 'tel', requis: false, max: 30, auto: 'tel' },
      {
        nom: 'sujet',
        label: 'Votre situation',
        type: 'select',
        requis: true,
        options: ['Étudiant(e)', 'Jeune professionnel(le)', 'Membre de l’OIJD', 'Autre'],
      },
      { nom: 'organisation', label: 'Établissement ou organisation', type: 'text', requis: false, max: 120, auto: 'organization' },
      { nom: 'message', label: 'Une question ou une attente particulière ?', type: 'textarea', requis: false, max: 1000 },
    ],
  },

  partenariat: {
    objet: 'Proposition de partenariat',
    bouton: 'Envoyer la proposition',
    succes: 'Merci, votre proposition est bien partie. Le bureau l’étudiera et vous répondra.',
    champs: [
      { nom: 'nom', label: 'Nom et fonction', type: 'text', requis: true, max: 120, auto: 'name' },
      { nom: 'organisation', label: 'Organisation', type: 'text', requis: true, max: 120, auto: 'organization' },
      { nom: 'email', label: 'Adresse e-mail', type: 'email', requis: true, max: 120, auto: 'email' },
      { nom: 'telephone', label: 'Téléphone', type: 'tel', requis: false, max: 30, auto: 'tel' },
      {
        nom: 'sujet',
        label: 'Type de partenariat',
        type: 'select',
        requis: true,
        options: ['Institutionnel', 'Financement', 'Formation', 'Médias', 'Autre'],
      },
      { nom: 'message', label: 'Présentez votre proposition', type: 'textarea', requis: true, max: 2000 },
    ],
  },
}
