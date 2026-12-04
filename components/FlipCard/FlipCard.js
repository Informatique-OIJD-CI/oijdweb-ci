'use client'

import { useState } from 'react'
import * as Icones from 'react-icons/fi'
import styles from './FlipCard.module.css'

// Carte qui se retourne en 3D (survol, clic ou clavier).
// Props : titre, icone (nom Feather, ex. "FiGlobe"), resume, details (liste de textes)
export default function FlipCard({ titre, icone, resume, details = [] }) {
  const [retournee, setRetournee] = useState(false)
  const Icone = Icones[icone] || Icones.FiFlag

  return (
    <button
      type="button"
      className={`${styles.carte} ${retournee ? styles.retournee : ''}`}
      aria-pressed={retournee}
      onClick={() => setRetournee(!retournee)}
    >
      <span className={styles.interieur}>
        <span className={`${styles.face} ${styles.recto}`}>
          <span className={styles.rond}>
            <Icone size={34} aria-hidden="true" />
          </span>
          <span className={styles.titre}>{titre}</span>
        </span>

        <span className={`${styles.face} ${styles.verso}`}>
          <span className={styles.titre}>{titre}</span>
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
    </button>
  )
}