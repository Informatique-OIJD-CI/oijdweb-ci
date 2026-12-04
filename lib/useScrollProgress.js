'use client'

import { useEffect, useRef } from 'react'

// Suit la progression du défilement (0 à 1) à l'intérieur d'une "scène" haute.
// N'écoute le défilement QUE lorsque la scène est proche de l'écran :
// aucune animation ne tourne en arrière-plan quand on est ailleurs sur la page.
export function useScrollProgress(ref, onProgress) {
  const rappel = useRef(onProgress)
  rappel.current = onProgress

  useEffect(() => {
    const element = ref.current
    if (!element) return undefined
    let attente = false

    function calculer() {
      attente = false
      const r = element.getBoundingClientRect()
      const total = r.height - window.innerHeight
      const p = total > 0 ? Math.min(Math.max(-r.top / total, 0), 1) : 0
      rappel.current(p)
    }

    function demander() {
      if (attente) return
      attente = true
      requestAnimationFrame(calculer)
    }

    function ecouter(oui) {
      const action = oui ? 'addEventListener' : 'removeEventListener'
      window[action]('scroll', demander, { passive: true })
      window[action]('resize', demander)
    }

    const observateur = new IntersectionObserver(
      ([entree]) => {
        ecouter(entree.isIntersecting)
        if (entree.isIntersecting) demander()
      },
      { rootMargin: '200px 0px' },
    )
    observateur.observe(element)

    return () => {
      observateur.disconnect()
      ecouter(false)
    }
  }, [ref])
}