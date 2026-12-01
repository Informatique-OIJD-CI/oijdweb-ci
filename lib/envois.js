// Limite le nombre d'envois de formulaire par adresse IP : 5 envois toutes les 10 minutes.
// Les compteurs sont gardés en mémoire (pas de base de données).
const MAX_ENVOIS = 5
const FENETRE_MS = 10 * 60 * 1000

const historique = new Map()

// Renvoie true si l'envoi est autorisé (et l'enregistre), false si la limite est atteinte.
export function peutEnvoyer(cle) {
  const maintenant = Date.now()
  const recents = (historique.get(cle) || []).filter((t) => maintenant - t < FENETRE_MS)

  if (recents.length >= MAX_ENVOIS) {
    historique.set(cle, recents)
    return false
  }

  recents.push(maintenant)
  historique.set(cle, recents)

  // Évite que la mémoire grossisse sans fin.
  if (historique.size > 1000) {
    for (const [autreCle, valeurs] of historique) {
      if (valeurs.every((t) => maintenant - t >= FENETRE_MS)) historique.delete(autreCle)
    }
  }
  return true
}