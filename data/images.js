// Toutes les photos du site. Les fichiers sont dans public/images/.
// Pour ajouter une photo : déposez-la dans public/images, puis ajoutez une ligne ici.
// La clé (ex. "groupe") sert ensuite dans les autres fichiers de data/.
export const images = {
  groupe: { src: '/images/groupe-jeunes.webp', alt: 'Groupe de jeunes de l’OIJD réunis devant la bannière de l’organisation' },
  accord: { src: '/images/signature-accord.webp', alt: 'Poignée de main lors de la signature d’un accord devant les drapeaux' },
  atelier: { src: '/images/atelier-formation.webp', alt: 'Atelier de formation avec des jeunes autour d’une table' },
  anniversaire: { src: '/images/anniversaire-1-an.webp', alt: 'Affiche des un an d’engagement de l’OIJD Côte d’Ivoire' },
  simulation: { src: '/images/simulation-diplomatique.webp', alt: 'Participants tenant des plaques de pays lors d’une simulation diplomatique' },
  fabrique: { src: '/images/fabrique-diplomatie.webp', alt: 'Participants devant le panneau de La Fabrique Diplomatie' },
  conference: { src: '/images/conference-puissance.webp', alt: 'Panel de conférence sur l’image d’une nation' },
  zlecaf: { src: '/images/semaine-zlecaf.webp', alt: 'Quatre membres de l’OIJD devant le panneau de la Semaine de la ZLECAf' },
  rencontre: { src: '/images/rencontre-groupe.webp', alt: 'Groupe de jeunes assis lors d’une rencontre' },
}

// Photo utilisée si une clé est inconnue.
export const imageParDefaut = images.groupe