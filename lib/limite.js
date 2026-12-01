// Limite les tentatives de connexion par adresse IP.
// Les compteurs sont gardés en mémoire (pas de base de données).
const MAX_ECHECS = 5
const DUREE_MS = 15 * 60 * 1000

const echecs = new Map()

// Renvoie le nombre de secondes à attendre, ou 0 si l'accès est permis.
export function secondesRestantes(cle) {
  const entree = echecs.get(cle)
  if (!entree) return 0

  if (Date.now() > entree.fin) {
    echecs.delete(cle)
    return 0
  }

  if (entree.nombre < MAX_ECHECS) return 0
  return Math.ceil((entree.fin - Date.now()) / 1000)
}

export function noterEchec(cle) {
  const maintenant = Date.now()
  const entree = echecs.get(cle)

  if (!entree || maintenant > entree.fin) {
    echecs.set(cle, { nombre: 1, fin: maintenant + DUREE_MS })
  } else {
    entree.nombre += 1
  }

  // Évite que la mémoire grossisse sans fin.
  if (echecs.size > 1000) {
    for (const [autreCle, valeur] of echecs) {
      if (maintenant > valeur.fin) echecs.delete(autreCle)
    }
  }
}

export function effacer(cle) {
  echecs.delete(cle)
}