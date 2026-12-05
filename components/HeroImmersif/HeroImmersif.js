'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'

const DUREE = 6500 // durée d’une diapositive, en millisecondes

export default function HeroImmersif({ slides }) {
  const [i, setI] = useState(0)
  const [pause, setPause] = useState(false)
  const departX = useRef(null)
  const n = slides.length
  const aller = (k) => setI(((k % n) + n) % n)

  useEffect(() => {
    const touche = (e) => { if (e.key === 'ArrowRight') aller(i + 1); if (e.key === 'ArrowLeft') aller(i - 1) }
    addEventListener('keydown', touche)
    return () => removeEventListener('keydown', touche)
  })

  const s = slides[i]
  return (
    <section className="hero-im" aria-roledescription="carrousel" aria-label="Photos de l’organisation"
      onMouseEnter={() => setPause(true)} onMouseLeave={() => setPause(false)}
      onPointerDown={(e) => { departX.current = e.clientX }}
      onPointerUp={(e) => { if (departX.current === null) return; const d = e.clientX - departX.current; departX.current = null; if (Math.abs(d) > 60) aller(i + (d < 0 ? 1 : -1)) }}>
      <div className="hero-im-fond" aria-hidden="true">
        {slides.map((x, k) => (
          <div key={x.src} className={`hero-im-slide ${k === i ? 'actif' : ''}`}>
            <Image src={x.src} alt="" fill priority={k === 0} sizes="100vw" />
          </div>
        ))}
      </div>

      <div className="conteneur hero-im-contenu">
        <span className="hero-im-tag">Section Côte d’Ivoire · Jeunesse diplomatique</span>
        <h1>Penser <em>globalement.</em><br />Agir localement.</h1>
        <p>Former, connecter et engager la jeunesse ivoirienne dans la diplomatie et la coopération internationale.</p>
        <div className="fx-cta">
          <Link href="/adhesion" className="bouton">Devenir membre</Link>
          <Link href="/organisation" className="hero-im-ghost">Découvrir l’OIJD</Link>
        </div>
      </div>

      <div className="conteneur hero-im-bas">
        <div className="hero-im-legende" aria-live="polite">
          <span>{String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
          <strong key={s.src}>{s.titre}</strong>
          <small>{s.legende}</small>
        </div>
        <div className="hero-im-rail" aria-label="Aperçu des photos">
          {[1, 2, 3].map((d) => { const k = (i + d) % n; return (
            <button key={k} type="button" onClick={() => aller(k)} aria-label={`Voir : ${slides[k].titre}`}>
              <Image src={slides[k].src} alt="" fill sizes="140px" />
            </button>) })}
        </div>
        <div className="hero-im-ctrl">
          <button type="button" onClick={() => aller(i - 1)} aria-label="Photo précédente"><FiArrowLeft /></button>
          <button type="button" onClick={() => aller(i + 1)} aria-label="Photo suivante"><FiArrowRight /></button>
        </div>
      </div>

      <div className="hero-im-barres conteneur" role="tablist">
        {slides.map((x, k) => (
          <button key={x.src} type="button" role="tab" aria-selected={k === i} aria-label={x.titre} onClick={() => aller(k)}
            className={k < i ? 'fait' : ''}>
            <span className={k === i ? 'actif' : ''} style={k === i ? { animationDuration: `${DUREE}ms`, animationPlayState: pause ? 'paused' : 'running' } : undefined}
              onAnimationEnd={k === i ? () => aller(i + 1) : undefined} />
          </button>
        ))}
      </div>
    </section>
  )
}
