'use client'

import { useRef, useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import NewsCard from '@/components/NewsCard/NewsCard'
import { useActualites } from '@/lib/useActualites'
import styles from './NewsCoverflow.module.css'

// Carrousel 3D : la carte du milieu est grande, les voisines sont inclinées.
export default function NewsCoverflow({ limite = 5 }) {
  const actus = useActualites().slice(0, limite)
  const [index, setIndex] = useState(0)
  const depart = useRef(null)
  const glisse = useRef(false)
  const total = actus.length

  if (total === 0) return <p>Aucune actualité pour le moment.</p>

  const aller = (n) => setIndex(Math.min(Math.max(n, 0), total - 1))

  // Glisser au doigt (ou à la souris) pour changer d'actualité.
  function appui(e) {
    depart.current = e.clientX
    glisse.current = false
  }

  function relache(e) {
    if (depart.current === null) return
    const ecart = e.clientX - depart.current
    depart.current = null
    if (Math.abs(ecart) > 50) {
      glisse.current = true
      aller(index + (ecart < 0 ? 1 : -1))
    }
  }

  function touche(e) {
    if (e.key === 'ArrowLeft') aller(index - 1)
    if (e.key === 'ArrowRight') aller(index + 1)
  }

  return (
    <div
      className={styles.scene}
      role="group"
      aria-roledescription="carrousel"
      aria-label="Actualités"
      onKeyDown={touche}
    >
      <div className={styles.piste} onPointerDown={appui} onPointerUp={relache} onPointerCancel={() => (depart.current = null)}>
        {actus.map((a, i) => {
          const decalage = i - index
          const position = Math.abs(decalage) > 1 ? 'loin' : String(decalage)
          return (
            <div
              key={a.id}
              className={styles.element}
              data-position={position}
              aria-hidden={decalage !== 0}
              onClick={() => decalage !== 0 && !glisse.current && aller(i)}
            >
              <NewsCard actu={a} actif={decalage === 0} />
            </div>
          )
        })}
      </div>

      <div className={styles.commandes}>
        <button type="button" onClick={() => aller(index - 1)} disabled={index === 0} aria-label="Actualité précédente">
          <FiChevronLeft size={22} />
        </button>
        <span aria-live="polite">
          {index + 1} / {total}
        </span>
        <button type="button" onClick={() => aller(index + 1)} disabled={index === total - 1} aria-label="Actualité suivante">
          <FiChevronRight size={22} />
        </button>
      </div>
    </div>
  )
}
