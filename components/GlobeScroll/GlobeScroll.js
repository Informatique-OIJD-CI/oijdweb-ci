'use client'

import { useEffect, useRef, useState } from 'react'
import { etapes, titreGlobe } from '@/data/globe'
import { allerA } from '@/lib/defilement'
import styles from './GlobeScroll.module.css'

const borner = (v, min, max) => Math.min(max, Math.max(min, v))

// Globe 3D qui reste en place pendant que la page défile : il tourne d'un lieu à l'autre.
// Sans WebGL ou avec "moins d'animations" activé, la section devient une simple liste.
export default function GlobeScroll() {
  const section = useRef(null)
  const scene = useRef(null)
  const canvas = useRef(null)
  const [actif, setActif] = useState(0)
  const [statique, setStatique] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStatique(true)
      return undefined
    }

    // On garde les éléments dans des variables locales : les refs peuvent devenir null
    // si React démonte le composant pendant qu'un rappel est encore en attente.
    const elSection = section.current
    const elScene = scene.current
    const elCanvas = canvas.current
    if (!elSection || !elScene || !elCanvas) return undefined

    let moteur = null
    let annule = false
    let image = 0
    let visible = true
    let dernier = 0
    let observateurTaille = null
    let observateurVue = null

    function progression() {
      const rect = elSection.getBoundingClientRect()
      const total = rect.height - elScene.clientHeight
      return total > 0 ? borner(-rect.top / total, 0, 1) : 0
    }

    function boucle(temps) {
      if (annule) return
      image = requestAnimationFrame(boucle)
      if (!visible || !moteur) return
      const p = progression()
      moteur.rendre(p, temps)
      const courant = Math.round(p * (etapes.length - 1))
      if (courant !== dernier) {
        dernier = courant
        setActif(courant)
      }
    }

    import('./scene')
      .then(({ creerScene }) => {
        if (annule) return
        try {
          moteur = creerScene(elCanvas, etapes)
        } catch {
          setStatique(true)
          return
        }
        moteur.redimensionner(elCanvas.clientWidth, elCanvas.clientHeight)

        observateurTaille = new ResizeObserver(() => {
          if (annule || !moteur) return
          moteur.redimensionner(elCanvas.clientWidth, elCanvas.clientHeight)
        })
        observateurTaille.observe(elCanvas)

        // On ne dessine que lorsque la section est à l'écran.
        observateurVue = new IntersectionObserver(([entree]) => {
          visible = entree.isIntersecting
        })
        observateurVue.observe(elSection)

        image = requestAnimationFrame(boucle)
      })
      .catch(() => setStatique(true))

    return () => {
      annule = true
      cancelAnimationFrame(image)
      if (observateurTaille) observateurTaille.disconnect()
      if (observateurVue) observateurVue.disconnect()
      if (moteur) moteur.detruire()
      moteur = null
    }
  }, [])

  function aller(i) {
    if (!section.current || !scene.current) return
    const rect = section.current.getBoundingClientRect()
    const total = rect.height - scene.current.clientHeight
    const debut = window.scrollY + rect.top
    allerA(debut + (i / (etapes.length - 1)) * total)
  }

  if (statique) {
    return (
      <section className={styles.statique} aria-labelledby="globe-titre">
        <div className="conteneur">
          <h2 id="globe-titre">{titreGlobe}</h2>
          <ul className={styles.listeStatique}>
            {etapes.map((e) => (
              <li key={e.id}>
                <h3>
                  {e.lieu}, <span>{e.pays}</span>
                </h3>
                <p>{e.texte}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    )
  }

  return (
    <section
      ref={section}
      className={styles.section}
      style={{ '--n': etapes.length }}
      aria-labelledby="globe-titre"
    >
      <div ref={scene} className={styles.scene}>
        <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />

        <div className={`conteneur ${styles.contenu}`}>
          <div className={styles.colonne}>
            <h2 id="globe-titre" className={styles.titre}>
              {titreGlobe}
            </h2>

            <div className={styles.etapes}>
              {etapes.map((e, i) => (
                <article
                  key={e.id}
                  className={styles.etape}
                  data-actif={i === actif}
                  aria-hidden={i !== actif}
                >
                  <h3>
                    {e.lieu}
                    <span>{e.pays}</span>
                  </h3>
                  <p>{e.texte}</p>
                </article>
              ))}
            </div>

            <nav className={styles.lieux} aria-label="Lieux du globe">
              {etapes.map((e, i) => (
                <button
                  key={e.id}
                  type="button"
                  className={i === actif ? styles.lieuActif : ''}
                  aria-current={i === actif}
                  onClick={() => aller(i)}
                >
                  {e.lieu}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  )
}