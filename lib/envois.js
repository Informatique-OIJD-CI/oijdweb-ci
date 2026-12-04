// Limite le nombre d'envois de formulaire.
// - Par adresse IP : 5 envois toutes les 10 minutes.
// - Pour tout le site : 60 envois par heure (protège la boîte mail contre une attaque venant de nombreuses IP).
// Les compteurs sont gardés en mémoire (pas de base de données) : sur un hébergeur "serverless"
// comme Vercel, chaque instance a ses propres compteurs. C'est une protection de base, pas absolue.
const MAX_ENVOIS = 5
const FENETRE_MS = 10 * 60 * 1000

const MAX_GLOBAL = 60
const FENETRE_GLOBALE_MS = 60 * 60 * 1000

const historique = new Map()
let envoisGlobaux = []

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

// Limite pour l'ensemble du site, toutes adresses IP confondues.
export function peutEnvoyerGlobal() {
  const maintenant = Date.now()
  envoisGlobaux = envoisGlobaux.filter((t) => maintenant - t < FENETRE_GLOBALE_MS)
  if (envoisGlobaux.length >= MAX_GLOBAL) return false
  envoisGlobaux.push(maintenant)
  return true
}
