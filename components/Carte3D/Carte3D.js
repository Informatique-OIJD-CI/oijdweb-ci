'use client'
import Image from 'next/image'
import { useRef, useState } from 'react'
import { FiRotateCw } from 'react-icons/fi'

// Carte officielle 3D : inclinaison, reflet holographique, plaque flottante et verso à retourner.
// Props : src, nom, badge, role, stats [[valeur, libellé]], dos { texte, devise } (facultatif)
export default function Carte3D({ src, nom, badge, role, stats = [], dos, position = 'top' }) {
  const ref = useRef(null)
  const [retourne, setRetourne] = useState(false)
  const bouger = (e) => {
    const n = ref.current
    if (!n) return
    const r = n.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    n.style.setProperty('--ry', `${(x - 0.5) * 16}`)
    n.style.setProperty('--rx', `${(0.5 - y) * 14}`)
    n.style.setProperty('--gx', `${x * 100}%`); n.style.setProperty('--gy', `${y * 100}%`)
    n.style.setProperty('--px', `${(0.5 - x) * 14}`); n.style.setProperty('--py', `${(0.5 - y) * 14}`)
  }
  const quitter = () => { const n = ref.current; if (!n) return; ['--rx', '--ry', '--px', '--py'].forEach((v) => n.style.setProperty(v, '0')); n.classList.add('repos'); setTimeout(() => n.classList.remove('repos'), 600) }
  return (
    <div className="c3d" onPointerMove={bouger} onPointerLeave={quitter}>
      <div className="c3d-in" ref={ref}>
        <div className={`c3d-flip ${retourne ? 'retourne' : ''}`}>
          <div className="c3d-face">
            <div className="c3d-photo">
              <Image src={src} alt={nom} fill sizes="(min-width:900px) 460px,90vw" style={{ objectPosition: position }} />
              <span className="c3d-lueur" aria-hidden="true" /><span className="c3d-holo" aria-hidden="true" />
            </div>
            <span className="c3d-badge">{badge}</span>
            <Image className="c3d-sceau" src="/logo-emblem.png" alt="" width={56} height={40} aria-hidden="true" />
            <div className="c3d-plaque">
              <h3>{nom}</h3><p>{role}</p>
              {stats.length ? <ul className="c3d-stats">{stats.map(([v, l]) => <li key={l}><b>{v}</b><span>{l}</span></li>)}</ul> : null}
            </div>
          </div>
          {dos ? (
            <div className="c3d-dos" aria-hidden={!retourne}>
              <Image src="/logo-emblem.png" alt="" width={64} height={46} />
              <span className="c3d-badge" style={{ position: 'static', transform: 'none' }}>{badge}</span>
              <h3>{nom}</h3><p>{dos.texte}</p>
              {dos.devise ? <q>{dos.devise}</q> : null}
            </div>
          ) : null}
        </div>
        {dos ? <button type="button" className="c3d-tourne" aria-pressed={retourne} onClick={() => setRetourne(!retourne)}><FiRotateCw aria-hidden="true" /> {retourne ? 'Voir le portrait' : 'Retourner la carte'}</button> : null}
      </div>
    </div>
  )
}
