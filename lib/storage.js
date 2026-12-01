// Brouillons d'actualités gardés dans le navigateur de l'administrateur.
export const CLE_BROUILLONS = 'oijd-brouillons'

export function lireBrouillons() {
  try {
    const brut = window.localStorage.getItem(CLE_BROUILLONS)
    const liste = brut ? JSON.parse(brut) : []
    return Array.isArray(liste) ? liste : []
  } catch {
    return []
  }
}

export function ecrireBrouillons(liste) {
  try {
    window.localStorage.setItem(CLE_BROUILLONS, JSON.stringify(liste))
  } catch {
    // Stockage indisponible : on ignore.
  }
}