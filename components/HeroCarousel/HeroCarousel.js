'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { diapositives } from '@/data/accueil'
import { images } from '@/data/images'
import { site } from '@/data/site'
import styles from './HeroCarousel.module.css'

const DELAI = 6000

export default function HeroCarousel() {
  const [index, setIndex] = useState(0)
  const [pause, setPause] = useState(false)
  const total = diapositives.length

  // Défilement automatique, sauf si l'utilisateur survole ou préfère moins d'animations.
  useEffect(() => {
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (pause || reduit) return undefined
    const minuteur = setInterval(() => setIndex((i) => (i + 1) % total), DELAI)
    return () => clearInterval(minuteur)
  }, [pause, total])

  const aller = (n) => setIndex((n + total) % total)

  return (
    <section
      className={styles.hero}
      aria-roledescription="carrousel"
      aria-label="Photos de l’OIJD"
      onMouseEnter={() => setPause(true)}
      onMouseLeave={() => setPause(false)}
      onFocus={() => setPause(true)}
      onBlur={() => setPause(false)}
    >
      {diapositives.map((d, i) => (
        <Image
          key={d.image}
          src={images[d.image].src}
          alt={i === index ? images[d.image].alt : ''}
          fill
          priority={i === 0}
          quality={90}
          sizes="100vw"
          className={`${styles.photo} ${i === index ? styles.active : ''}`}
          style={{ objectPosition: d.position }}
        />
      ))}

      <div className={styles.voile} aria-hidden="true" />

      <div className={`conteneur ${styles.contenu}`}>
        <p className={styles.section}>{site.section}</p>
        <h1>{site.slogan}</h1>
        <div className={styles.actions}>
          <Link href="/appels-doffres" className="bouton">
            Voir les appels
          </Link>
          <Link href="/departements" className="bouton bouton-contour">
            Découvrir l’OIJD
          </Link>
        </div>
      </div>

      <div className={`conteneur ${styles.commandes}`}>
        <p className={styles.legende} aria-live="polite">
          {diapositives[index].legende}
        </p>
        <div className={styles.boutons}>
          <button type="button" onClick={() => aller(index - 1)} aria-label="Photo précédente">
            <FiChevronLeft size={22} />
          </button>
          <div className={styles.points}>
            {diapositives.map((d, i) => (
              <button
                key={d.image}
                type="button"
                className={i === index ? styles.pointActif : ''}
                onClick={() => aller(i)}
                aria-label={`Photo ${i + 1} sur ${total}`}
                aria-current={i === index}
              />
            ))}
          </div>
          <button type="button" onClick={() => aller(index + 1)} aria-label="Photo suivante">
            <FiChevronRight size={22} />
          </button>
        </div>
      </div>
    </section>
  )
}