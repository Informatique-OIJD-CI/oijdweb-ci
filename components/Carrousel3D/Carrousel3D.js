'use client'
import Image from 'next/image'
import { useRef, useState } from 'react'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'

// Vitrine 3D (modèle « showcase slider » + carte de joueur) : la carte active est de face, les autres tournent en arrière-plan.
// items : [{ nom, badge, role, texte, src (ou null) }]
export default function Carrousel3D({ items }) {
  const [a, setA] = useState(0)
  const depart = useRef(null)
  const n = items.length
  const aller = (k) => setA(((k % n) + n) % n)
  const rel = (i) => { let d = i - a; if (d > n / 2) d -= n; if (d < -n / 2) d += n; return d }
  const m = items[a]
  const ini = (nom) => nom.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('')
  return (
    <div className="c3s" tabIndex={0} aria-roledescription="carrousel" aria-label="Équipe dirigeante"
      onKeyDown={(e) => { if (e.key === 'ArrowRight') aller(a + 1); if (e.key === 'ArrowLeft') aller(a - 1) }}>
      <div className="c3s-scene"
        onPointerDown={(e) => { depart.current = e.clientX }}
        onPointerUp={(e) => { if (depart.current === null) return; const d = e.clientX - depart.current; depart.current = null; if (Math.abs(d) > 50) aller(a + (d < 0 ? 1 : -1)) }}>
        {items.map((x, i) => {
          const d = rel(i), ab = Math.abs(d)
          return (
            <button key={x.nom} type="button" className={`c3s-card ${d === 0 ? 'actif' : ''} ${ab > 2 ? 'loin' : ''}`}
              style={{ '--d': d, '--ab': ab, zIndex: 10 - ab }} onClick={() => aller(i)} aria-label={x.nom} tabIndex={d === 0 ? 0 : -1}>
              <span className="c3s-photo">
                {x.src ? <Image src={x.src} alt="" fill sizes="280px" /> : <b>{ini(x.nom)}</b>}
                <i className="c3s-holo" aria-hidden="true" />
              </span>
              <span className="c3s-plaque"><strong>{x.nom}</strong><small>{x.badge}</small></span>
            </button>
          )
        })}
      </div>
      <div className="c3s-ctrl">
        <button type="button" onClick={() => aller(a - 1)} aria-label="Précédent"><FiArrowLeft /></button>
        <span>{String(a + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
        <button type="button" onClick={() => aller(a + 1)} aria-label="Suivant"><FiArrowRight /></button>
      </div>
      <div className="c3s-legende" key={m.nom} aria-live="polite">
        <span className="badge-o">{m.badge}</span>
        <h3>{m.nom}</h3>
        {m.role ? <p><strong>{m.role}</strong></p> : null}
        <p>{m.texte}</p>
      </div>
    </div>
  )
}
