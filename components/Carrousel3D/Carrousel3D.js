'use client'

import { useEffect, useState } from 'react'
import * as Icones from 'react-icons/fi'
import { FiChevronLeft, FiChevronRight, FiPause, FiPlay } from 'react-icons/fi'
import styles from './Carrousel3D.module.css'

const LARGEUR = 260 // largeur d'une carte en pixels (même valeur dans le CSS : --largeur)
const DELAI_AUTO = 4500 // temps entre deux cartes, en millisecondes

// Cartes disposées en anneau 3D. Props : elements (liste de départements : nom, icone, resume, missions)
export default function Carrousel3D({ elements }) {
  const [position, setPosition] = useState(0) // grandit sans fin : évite le grand tour en arrière
  const [auto, setAuto] = useState(true)
  const [survol, setSurvol] = useState(false)
  const [reduit, setReduit] = useState(false)

  const total = elements.length
  const nb = Math.max(total, 3)
  const pas = 360 / nb
  const rayon = Math.round((LARGEUR / 2 / Math.tan(Math.PI / nb)) * 1.25)
  const actif = ((position % total) + total) % total

  useEffect(() => {
    setReduit(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  useEffect(() => {
    if (!auto || survol || reduit) return
    const minuteur = setInterval(() => setPosition((p) => p + 1), DELAI_AUTO)
    return () => clearInterval(minuteur)
  }, [auto, survol, reduit])

  function aller(i) {
    let ecart = (((i - actif) % total) + total) % total
    if (ecart > total / 2) ecart -= total
    setPosition((p) => p + ecart)
  }

  function touche(e) {
    if (e.key === 'ArrowLeft') setPosition((p) => p - 1)
    if (e.key === 'ArrowRight') setPosition((p) => p + 1)
  }

  return (
    <div
      className={styles.bloc}
      role="group"
      aria-roledescription="carrousel"
      aria-label="Départements"
      onKeyDown={touche}
      onMouseEnter={() => setSurvol(true)}
      onMouseLeave={() => setSurvol(false)}
      onFocus={() => setSurvol(true)}
      onBlur={() => setSurvol(false)}
    >
      <div className={styles.scene}>
        <div
          className={styles.anneau}
          style={{ transform: `translateZ(${-rayon}px) rotateY(${-position * pas}deg)` }}
        >
          {elements.map((d, i) => {
            const Icone = Icones[d.icone] || Icones.FiFlag
            return (
              <article
                key={d.id}
                className={`${styles.carte} ${styles[`teinte${i % 3}`]} ${i === actif ? styles.active : ''}`}
                style={{ transform: `rotateY(${i * pas}deg) translateZ(${rayon}px)` }}
                onClick={() => aller(i)}
              >
                <Icone size={40} aria-hidden="true" />
                <h3>{d.nom}</h3>
                <p>{d.resume}</p>
                {d.missions ? (
                  <ul>
                    {d.missions.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
            )
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {elements[actif].nom}
      </p>

      <div className={styles.commandes}>
        <button type="button" className={styles.fleche} onClick={() => setPosition((p) => p - 1)} aria-label="Département précédent">
          <FiChevronLeft size={24} aria-hidden="true" />
        </button>

        <div className={styles.points}>
          {elements.map((d, i) => (
            <button
              key={d.id}
              type="button"
              className={`${styles.point} ${i === actif ? styles.pointActif : ''}`}
              onClick={() => aller(i)}
              aria-label={d.nom}
              aria-current={i === actif ? 'true' : undefined}
            />
          ))}
        </div>

        <button type="button" className={styles.fleche} onClick={() => setPosition((p) => p + 1)} aria-label="Département suivant">
          <FiChevronRight size={24} aria-hidden="true" />
        </button>

        <button
          type="button"
          className={styles.fleche}
          onClick={() => setAuto(!auto)}
          aria-label={auto ? 'Arrêter le défilement automatique' : 'Lancer le défilement automatique'}
        >
          {auto ? <FiPause size={20} aria-hidden="true" /> : <FiPlay size={20} aria-hidden="true" />}
        </button>
      </div>
    </div>
  )
}