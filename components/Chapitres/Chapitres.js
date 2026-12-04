'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { FiArrowRight } from 'react-icons/fi'
import { chapitres as contenu } from '@/data/immersion'
import { useMouvementReduit } from '@/lib/useMouvementReduit'
import { useScrollProgress } from '@/lib/useScrollProgress'
import styles from './Chapitres.module.css'

// Chapitres plein écran : le fond change de couleur (orange, vert, blanc)
// et la photo se penche en 3D pendant qu'on défile.
// Textes, couleurs et photos : data/immersion.js
export default function Chapitres() {
  const scene = useRef(null)
  const cartes = useRef([])
  const [actif, setActif] = useState(0)
  const reduit = useMouvementReduit()

  const { titre, chapitres } = contenu
  const nombre = chapitres.length

  useScrollProgress(scene, (p) => {
    if (reduit) return
    const position = p * nombre
    setActif(Math.min(nombre - 1, Math.floor(position)))
    cartes.current.forEach((carte, i) => {
      if (!carte) return
      // 0 au début du chapitre, 1 à la fin.
      const local = Math.min(1, Math.max(0, position - i))
      carte.style.setProperty('--incline-y', `${(0.5 - local) * 40}deg`)
      carte.style.setProperty('--incline-x', `${(local - 0.5) * 10}deg`)
    })
  })

  return (
    <section
      ref={scene}
      className={`${styles.scene} ${reduit ? styles.statique : ''}`}
      style={{ '--chapitres': nombre }}
      aria-label={titre}
    >
      <div className={styles.fixe}>
        {chapitres.map((c, i) => (
          <article
            key={c.numero}
            className={`${styles.chapitre} ${styles[c.theme]} ${i === actif ? styles.actif : ''}`}
          >
            <span className={styles.numero} aria-hidden="true">
              {c.numero}
            </span>

            <div className={`conteneur ${styles.contenu}`}>
              <div className={styles.texte}>
                <h2>{c.titre}</h2>
                <p>{c.texte}</p>
                <Link href={c.lien} className={styles.lien} tabIndex={i === actif || reduit ? 0 : -1}>
                  {c.texteLien}
                  <FiArrowRight aria-hidden="true" />
                </Link>
              </div>

              <div
                ref={(element) => {
                  cartes.current[i] = element
                }}
                className={styles.carte}
              >
                <Image src={c.photo.src} alt={c.photo.alt} fill quality={75} sizes="(min-width: 900px) 420px, 70vw" />
              </div>
            </div>

            <ol className={styles.points} aria-hidden="true">
              {chapitres.map((autre, j) => (
                <li key={autre.numero} className={j === i ? styles.pointActif : ''} />
              ))}
            </ol>
          </article>
        ))}

      </div>
    </section>
  )
}
