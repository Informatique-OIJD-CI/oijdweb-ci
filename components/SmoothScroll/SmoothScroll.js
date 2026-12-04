'use client'

import Lenis from 'lenis'
import { useEffect } from 'react'
import { enregistrerDefilement } from '@/lib/defilement'

// Défilement fluide pour tout le site. Ne rend rien à l'écran.
// Désactivé si le visiteur préfère moins d'animations.
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const html = document.documentElement
    const ancien = html.style.scrollBehavior
    html.style.scrollBehavior = 'auto'

    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 })
    enregistrerDefilement(lenis)

    let image = 0
    const boucle = (temps) => {
      lenis.raf(temps)
      image = requestAnimationFrame(boucle)
    }
    image = requestAnimationFrame(boucle)

    return () => {
      cancelAnimationFrame(image)
      enregistrerDefilement(null)
      lenis.destroy()
      html.style.scrollBehavior = ancien
    }
  }, [])

  return null
}