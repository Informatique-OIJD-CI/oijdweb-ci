'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { anneau } from '@/data/immersion'
import { useMouvementReduit } from '@/lib/useMouvementReduit'
import { useScrollProgress } from '@/lib/useScrollProgress'
import styles from './Cylindre3D.module.css'

// Anneau de photos en 3D : il tourne uniquement quand on défile.
// Le mot géant derrière glisse dans l'autre sens pour créer de la profondeur.
// Textes et photos : data/immersion.js
export default function Cylindre3D() {
  const scene = useRef(null)
  const bague = useRef(null)
  const mot = useRef(null)
  const [actif, setActif] = useState(0)
  const reduit = useMouvementReduit()

  const { titre, intro, motGeant, photos } = anneau
  const nombre = photos.length
  const pas = 360 / nombre
  // Rayon de l'anneau = (largeur d'une face / 2) / tan(180° / nombre de faces).
  const coefficient = 1 / (2 * Math.tan(Math.PI / nombre))

  useScrollProgress(scene, (p) => {
    if (reduit || !bague.current) return
    bague.current.style.setProperty('--angle', `${-p * (nombre - 1) * pas}deg`)
    mot.current.style.setProperty('--decalage', `${(0.5 - p) * 24}vw`)
    setActif(Math.round(p * (nombre - 1)))
  })

  return (
    <section ref={scene} className={`${styles.scene} ${reduit ? styles.statique : ''}`} aria-label={titre}>
      <div className={styles.fixe}>
        <span ref={mot} className={styles.mot} aria-hidden="true">
          {motGeant}
        </span>

        <div className={`conteneur ${styles.entete}`}>
          <h2>{titre}</h2>
          <p>{intro}</p>
        </div>

        <div className={styles.plateau}>
          <ul ref={bague} className={styles.bague}>
            {photos.map((photo, i) => (
              <li
                key={photo.src}
                className={styles.face}
                style={
                  reduit
                    ? undefined
                    : { transform: `rotateY(${i * pas}deg) translateZ(calc((var(--face) + 1.5rem) * ${coefficient.toFixed(4)}))` }
                }
              >
                <Image src={photo.src} alt={photo.alt} fill quality={75} sizes="(min-width: 900px) 300px, 45vw" />
              </li>
            ))}
          </ul>
        </div>

        <p className={styles.legende}>
          <span>
            {String(actif + 1).padStart(2, '0')} / {String(nombre).padStart(2, '0')}
          </span>
          {photos[actif].legende}
        </p>
      </div>
    </section>
  )
}
