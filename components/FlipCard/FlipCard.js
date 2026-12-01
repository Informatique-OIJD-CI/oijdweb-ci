'use client'

import { useState } from 'react'
import * as Icones from 'react-icons/fi'
import styles from './FlipCard.module.css'

// Inclinaison maximale en degrés (changez ici pour un effet plus ou moins fort).
const INCLINAISON_MAX = 12

// Carte 3D : s'incline vers la souris, se retourne au clic ou au clavier.
// Props : titre, icone (nom Feather, ex. "FiGlobe"), resume, details (liste de textes)
// Facultatif : initiales (affichées à la place de l'icône), versoTitre (titre du dos de la carte)
export default function FlipCard({ titre, icone, resume, details = [], initiales, versoTitre }) {
  const [retournee, setRetournee] = useState(false)
  const [angle, setAngle] = useState({ x: 0, y: 0 })
  const Icone = Icones[icone] || Icones.FiFlag

  function suivreSouris(e) {
    // Pas d'inclinaison au doigt : seulement avec une souris.
    if (e.pointerType !== 'mouse') return
    const zone = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - zone.left) / zone.width - 0.5
    const y = (e.clientY - zone.top) / zone.height - 0.5
    setAngle({ x: -y * INCLINAISON_MAX * 2, y: x * INCLINAISON_MAX * 2 })
  }

  function quitter() {
    setAngle({ x: 0, y: 0 })
  }

  return (
    <button
      type="button"
      className={styles.carte}
      aria-pressed={retournee}
      onClick={() => setRetournee(!retournee)}
      onPointerMove={suivreSouris}
      onPointerLeave={quitter}
    >
      <span
        className={styles.inclinaison}
        style={{ '--rx': `${angle.x}deg`, '--ry': `${angle.y}deg` }}
      >
        <span className={`${styles.interieur} ${retournee ? styles.retournee : ''}`}>
          <span className={`${styles.face} ${styles.recto}`}>
            {initiales ? <span className={styles.initiales}>{initiales}</span> : <Icone size={44} aria-hidden="true" />}
            <span className={styles.titre}>{titre}</span>
          </span>

          <span className={`${styles.face} ${styles.verso}`}>
            <span className={styles.titre}>{versoTitre || titre}</span>
            <span>{resume}</span>
            {details.length > 0 && (
              <span className={styles.details}>
                {details.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </span>
            )}
          </span>
        </span>
      </span>
    </button>
  )
}