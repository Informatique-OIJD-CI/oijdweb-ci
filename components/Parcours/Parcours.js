'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import Globe from '@/components/Globe/Globe'
import { chapitres } from '@/data/parcours'
import styles from './Parcours.module.css'

const MAINTIEN = 0.8 // temps de repos sur le dernier chapitre (en écrans de défilement)
const POSITION_MONDE = 24 // décalage du globe vers la gauche ou la droite (en % de la largeur)

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v))
const lisse = (t) => t * t * (3 - 2 * t)

// Découpe en biais : w va de 0 (rien de visible) à 1 (tout l'écran), le bord monte depuis le bas.
function coupe(w) {
  const haut = (1 - w) * 115
  return `polygon(0% ${haut}%, 100% ${haut - 15}%, 100% 110%, 0% 110%)`
}

// Valeur intermédiaire entre deux chapitres (le changement se fait en fin de chapitre).
function interpoler(valeurs, f) {
  const i = Math.min(Math.floor(f), valeurs.length - 1)
  const suivant = Math.min(i + 1, valeurs.length - 1)
  const t = lisse(clamp((f - i - 0.55) / 0.45))
  return valeurs[i] + (valeurs[suivant] - valeurs[i]) * t
}

// Parcours plein écran : le globe reste fixe, les fonds, les mots géants et les textes changent au défilement.
// Les chapitres se règlent dans data/parcours.js.
export default function Parcours() {
  const n = chapitres.length
  const total = n - 1 + MAINTIEN

  const scene = useRef(null)
  const section = useRef(null)
  const fonds = useRef([])
  const bandeaux = useRef([])
  const mots = useRef([])
  const textes = useRef([])
  const points = useRef([])
  const monde = useRef(null)
  const indice = useRef(null)
  const pilote = useRef({ tour: 0, zoom: chapitres[0].zoom, redessiner: null })

  useEffect(() => {
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const positions = chapitres.map((c) => (c.cote === 'gauche' ? POSITION_MONDE : -POSITION_MONDE))
    const zooms = chapitres.map((c) => c.zoom)
    const etat = { cible: 0, courant: 0, actif: false }
    let id = 0

    // f = avancement du parcours : 0 = chapitre 1, 1 = chapitre 2, etc.
    const appliquer = (f) => {
      chapitres.forEach((c, i) => {
        if (i > 0) {
          bandeaux.current[i].style.clipPath = coupe(lisse(clamp((f - (i - 0.38)) / 0.3)))
          fonds.current[i].style.clipPath = coupe(lisse(clamp((f - (i - 0.3)) / 0.3)))
        }

        mots.current[i].style.transform = `translate3d(${(i - f) * 75}vw, -50%, 0)`

        const entree = i === 0 ? 1 : clamp((f - (i - 0.15)) / 0.25)
        const sortie = i === n - 1 ? 1 : clamp((i + 0.95 - f) / 0.2)
        const visibilite = Math.min(entree, sortie)
        const texte = textes.current[i]
        texte.style.opacity = visibilite
        texte.style.visibility = visibilite < 0.02 ? 'hidden' : 'visible'
        texte.style.transform = `translate3d(0, ${(1 - entree) * 50 - (1 - sortie) * 30}px, 0)`

        points.current[i].classList.toggle(styles.pointActif, i === Math.min(n - 1, Math.floor(f + 0.3)))
      })

      monde.current.style.setProperty('--dx', interpoler(positions, f).toFixed(2))
      indice.current.style.opacity = 1 - clamp(f / 0.15)

      pilote.current.tour = f * 1.6
      pilote.current.zoom = interpoler(zooms, f)
      if (pilote.current.redessiner) pilote.current.redessiner()
    }

    const boucle = () => {
      etat.courant += (etat.cible - etat.courant) * 0.14
      if (Math.abs(etat.cible - etat.courant) < 0.0005) {
        etat.courant = etat.cible
        etat.actif = false
      }
      appliquer(etat.courant)
      if (etat.actif) id = requestAnimationFrame(boucle)
    }

    const lire = () => {
      const zone = section.current.getBoundingClientRect()
      const hauteur = scene.current.clientHeight || window.innerHeight
      etat.cible = clamp(-zone.top / hauteur, 0, total)
      if (reduit) {
        etat.courant = etat.cible
        appliquer(etat.courant)
        return
      }
      if (!etat.actif) {
        etat.actif = true
        id = requestAnimationFrame(boucle)
      }
    }

    lire()
    window.addEventListener('scroll', lire, { passive: true })
    window.addEventListener('resize', lire)
    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener('scroll', lire)
      window.removeEventListener('resize', lire)
    }
  }, [n, total])

  return (
    <section ref={section} className={styles.parcours} style={{ height: `${(total + 1) * 100}svh` }}>
      <div ref={scene} className={styles.scene}>
        {/* Fonds : chaque nouveau fond monte en biais, précédé d'une bande orange */}
        {chapitres.map((c, i) => (
          <div key={c.id} className={styles.couche} aria-hidden="true">
            {i > 0 && (
              <div
                ref={(el) => {
                  bandeaux.current[i] = el
                }}
                className={styles.bandeau}
                style={{ clipPath: coupe(0) }}
              />
            )}
            <div
              ref={(el) => {
                fonds.current[i] = el
              }}
              className={`${styles.fond} ${styles[c.teinte]}`}
              style={i > 0 ? { clipPath: coupe(0) } : undefined}
            />
          </div>
        ))}

        {/* Mots géants qui glissent derrière le globe */}
        {chapitres.map((c, i) => (
          <div
            key={c.id}
            ref={(el) => {
              mots.current[i] = el
            }}
            className={`${styles.mot} ${styles[c.teinte]}`}
            style={{ transform: `translate3d(${i * 75}vw, -50%, 0)` }}
            aria-hidden="true"
          >
            <span>{c.mot}</span>
          </div>
        ))}

        {/* Le globe : il tourne avec le défilement */}
        <div ref={monde} className={styles.monde} style={{ '--dx': chapitres[0].cote === 'gauche' ? POSITION_MONDE : -POSITION_MONDE }}>
          <Globe pilote={pilote} />
        </div>

        {/* Les textes */}
        {chapitres.map((c, i) => (
          <div
            key={c.id}
            ref={(el) => {
              textes.current[i] = el
            }}
            className={`${styles.texte} ${styles[c.cote]} ${styles[c.teinte]}`}
            style={i === 0 ? undefined : { opacity: 0, visibility: 'hidden' }}
          >
            <div className={styles.carte}>
              <h2>{c.titre}</h2>
              <p>{c.texte}</p>
              <div>
                <Link href={c.lien} className="bouton">
                  {c.libelle}
                </Link>
              </div>
            </div>
          </div>
        ))}

        <p ref={indice} className={styles.indice} aria-hidden="true">
          Faites défiler
          <span className={styles.trait} />
        </p>

        <div className={styles.points} aria-hidden="true">
          {chapitres.map((c, i) => (
            <span
              key={c.id}
              ref={(el) => {
                points.current[i] = el
              }}
              className={`${styles.point} ${i === 0 ? styles.pointActif : ''}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}