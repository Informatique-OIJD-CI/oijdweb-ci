// Les trois formulaires du site. Pour ajouter ou retirer un champ, modifiez la liste "champs".
// Le même fichier sert au navigateur (affichage) et au serveur (vérification), donc rien d'autre à changer.
// type d'un champ : 'text', 'email', 'tel', 'textarea' ou 'select' (avec "options").
import { appelsOffres } from '@/data/appels'
import { departements } from '@/data/departements'

export const formulaires = {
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
}