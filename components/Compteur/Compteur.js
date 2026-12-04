'use client'

import { useEffect, useRef, useState } from 'react'
import { useMouvementReduit } from '@/lib/useMouvementReduit'
import styles from './Compteur.module.css'

// Affiche un chiffre qui "monte" de 0 à sa valeur quand il apparaît à l'écran.
// Exemples de valeur : "14", "200+", "1 an". Le texte après le nombre est conservé.
export default function Compteur({ valeur, duree = 1400 }) {
  const texte = String(valeur)
  const correspondance = texte.match(/^(\d+)(.*)$/)
  const cible = correspondance ? Number(correspondance[1]) : 0
  const suffixe = correspondance ? correspondance[2] : ''

  const racine = useRef(null)
  const reduit = useMouvementReduit()
  const [courant, setCourant] = useState(cible)

  useEffect(() => {
    if (!correspondance || reduit) {
      setCourant(cible)
      return undefined
    }
    setCourant(0)
    let image = 0
    const observateur = new IntersectionObserver(
      ([entree]) => {
        if (!entree.isIntersecting) return
        observateur.disconnect()
        const debut = performance.now()
        const avancer = (maintenant) => {
          const t = Math.min((maintenant - debut) / duree, 1)
          const ease = 1 - Math.pow(1 - t, 3)
          setCourant(Math.round(cible * ease))
          if (t < 1) image = requestAnimationFrame(avancer)
        }
        image = requestAnimationFrame(avancer)
      },
      { threshold: 0.6 },
    )
    observateur.observe(racine.current)
    return () => {
      observateur.disconnect()
      cancelAnimationFrame(image)
    }
  }, [cible, correspondance, duree, reduit])

  if (!correspondance) return <span>{texte}</span>

  return (
    <span ref={racine} className={styles.nombre}>
      <span aria-hidden="true">
        {courant}
        {suffixe}
      </span>
      <span className={styles.cache}>{texte}</span>
    </span>
  )
}
