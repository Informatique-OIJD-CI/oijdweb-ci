'use client'

import Link from 'next/link'
import { useRef } from 'react'
import Globe from '@/components/Globe/Globe'
import { appelsOffres } from '@/data/appels'
import { departements } from '@/data/departements'
import { chiffresCles, site } from '@/data/site'
import styles from './Hero.module.css'

// Bandeau d'accueil : titre qui monte mot par mot, globe 3D, formes qui suivent la souris (parallaxe).
export default function Hero() {
  const scene = useRef(null)

  // Écrit la position de la souris (-1 à 1) dans deux variables CSS, sans redessiner React.
  function bouger(e) {
    if (e.pointerType !== 'mouse' || !scene.current) return
    const zone = scene.current.getBoundingClientRect()
    const x = ((e.clientX - zone.left) / zone.width - 0.5) * 2
    const y = ((e.clientY - zone.top) / zone.height - 0.5) * 2
    scene.current.style.setProperty('--px', x.toFixed(3))
    scene.current.style.setProperty('--py', y.toFixed(3))
  }

  const mots = site.accroche.split(' ')
  const chiffres = [
    { valeur: appelsOffres.filter((a) => a.statut === 'ouvert').length, libelle: 'appels ouverts' },
    { valeur: departements.length, libelle: 'départements' },
    ...chiffresCles,
  ]

  return (
    <section ref={scene} className={styles.hero} onPointerMove={bouger}>
      <span className={styles.cercle} style={{ '--f': 26 }} aria-hidden="true" />
      <span className={styles.carre} style={{ '--f': -42 }} aria-hidden="true" />
      <span className={styles.anneau} style={{ '--f': 60 }} aria-hidden="true" />

      <div className={`conteneur ${styles.interieur}`}>
        <div className={styles.contenu}>
          <div>
            <p className={styles.etiquette}>{site.section}</p>
            <h1 className={styles.titre}>
              {mots.map((mot, i) => (
                <span key={`${mot}-${i}`}>
                  <span className={styles.mot}>
                    <span style={{ animationDelay: `${0.1 * i}s` }}>{mot}</span>
                  </span>{' '}
                </span>
              ))}
            </h1>
            <p className={styles.slogan}>{site.slogan}</p>
            <div className={styles.actions}>
              <Link href="/appels-doffres" className="bouton">
                Voir les appels
              </Link>
              <Link href="/a-propos" className="boutonContour">
                Découvrir l’OIJD
              </Link>
            </div>
          </div>

          <div className={styles.monde}>
            <Globe />
            <p className={styles.indice}>Faites glisser pour faire tourner le globe.</p>
          </div>
        </div>

        <ul className={styles.chiffres}>
          {chiffres.map((c) => (
            <li key={c.libelle}>
              <strong>{c.valeur}</strong>
              <span>{c.libelle}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}