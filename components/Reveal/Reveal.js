'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './Reveal.module.css'

// Enveloppe un contenu : il se redresse en 3D quand il entre dans l'écran.
// Props : delay (en millisecondes, pour décaler plusieurs éléments), className
export default function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  // 'pret' = visible tout de suite (déjà à l'écran ou animations coupées)
  const [etat, setEtat] = useState('pret')

  useEffect(() => {
    const element = ref.current
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!element || reduit) return

    // Déjà visible au chargement : on ne cache rien, pas de clignotement.
    if (element.getBoundingClientRect().top < window.innerHeight) return

    setEtat('cache')
    const observeur = new IntersectionObserver(
      ([entree]) => {
        if (entree.isIntersecting) {
          setEtat('visible')
          observeur.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observeur.observe(element)
    return () => observeur.disconnect()
  }, [])

  const classe = etat === 'cache' ? styles.cache : etat === 'visible' ? styles.visible : ''

  return (
    <div ref={ref} className={`${classe} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}