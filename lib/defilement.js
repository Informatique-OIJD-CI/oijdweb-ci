// Petit pont entre le défilement fluide (Lenis) et les composants qui veulent faire défiler la page.
let instance = null

export function enregistrerDefilement(lenis) {
  instance = lenis
}

// Fait défiler la page jusqu'à la position y (en pixels), en douceur.
export function allerA(y) {
  if (instance) {
    instance.scrollTo(y, { duration: 1.4 })
  } else {
    window.scrollTo({ top: y, behavior: 'smooth' })
  }
}