'use client'

import { useRef } from 'react'
import { FiChevronLeft, FiChevronRight, FiGrid } from 'react-icons/fi'
import { typesActu } from '@/data/types'
import { useMouvementReduit } from '@/lib/useMouvementReduit'
import styles from './RoueTypes.module.css'

// Roue 3D des types d'actualités : choisir une face filtre la liste.
// Clavier : flèches gauche/droite. Tactile : balayer. Souris : cliquer une face.
// Si la personne a demandé moins d'animations, les faces s'affichent à plat.
// Props : comptes ({ 'appel-offres': 2, ... }), actif ('tous' ou un type), onChoisir(id).
export default function RoueTypes({ comptes, total, actif, onChoisir }) {
  const reduit = useMouvementReduit()
  const geste = useRef(null)

  const faces = [
    { id: 'tous', label: 'Tout', icone: FiGrid, teinte: '#14241b', texteSur: '#ffffff', nombre: total },
    ...Object.entries(typesActu)
      .filter(([id]) => comptes[id] > 0)
      .map(([id, t]) => ({ id, label: t.court, icone: t.icone, teinte: t.teinte, texteSur: t.texteSur, nombre: comptes[id] })),
  ]

  const index = Math.max(0, faces.findIndex((f) => f.id === actif))
  // Au moins 6 positions : avec 2 ou 3 faces seulement, l'anneau resterait écrasé.
  const positions = Math.max(faces.length, 6)
  const pas = 360 / positions
  const coefficient = 1 / (2 * Math.tan(Math.PI / positions))

  const aller = (i) => onChoisir(faces[(i + faces.length) % faces.length].id)

  function surClavier(e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      aller(index + 1)
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      aller(index - 1)
    }
  }

  const debut = (e) => {
    if (e.pointerType === 'mouse') return
    geste.current = e.clientX
  }
  const fin = (e) => {
    if (geste.current === null) return
    const dx = e.clientX - geste.current
    geste.current = null
    if (Math.abs(dx) > 40) aller(index + (dx < 0 ? 1 : -1))
  }

  return (
    <div className={`${styles.scene} ${reduit ? styles.plat : ''}`}>
      <button type="button" className={styles.fleche} onClick={() => aller(index - 1)} aria-label="Type précédent">
        <FiChevronLeft size={22} aria-hidden="true" />
      </button>

      <div className={styles.perspective} onPointerDown={debut} onPointerUp={fin} onPointerCancel={() => (geste.current = null)}>
        <div
          className={styles.anneau}
          role="radiogroup"
          aria-label="Filtrer les actualités par type"
          onKeyDown={surClavier}
          style={reduit ? undefined : { '--angle': `${-index * pas}deg`, '--rayon': `calc(var(--face) * ${coefficient.toFixed(4)})` }}
        >
          {faces.map((f, i) => {
            const Icone = f.icone
            const estActif = f.id === actif
            return (
              <div
                key={f.id}
                className={styles.slot}
                style={reduit ? undefined : { transform: `rotateY(${i * pas}deg) translateZ(var(--rayon))` }}
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={estActif}
                  tabIndex={estActif ? 0 : -1}
                  className={styles.face}
                  data-actif={estActif}
                  style={{ '--t': f.teinte, '--ts': f.texteSur }}
                  onClick={() => onChoisir(f.id)}
                >
                  <Icone size={26} aria-hidden="true" />
                  <span className={styles.nom}>{f.label}</span>
                  <span className={styles.nombre}>{f.nombre}</span>
                </button>
              </div>
            )
          })}
        </div>
      </div>

      <button type="button" className={styles.fleche} onClick={() => aller(index + 1)} aria-label="Type suivant">
        <FiChevronRight size={22} aria-hidden="true" />
      </button>
    </div>
  )
}
