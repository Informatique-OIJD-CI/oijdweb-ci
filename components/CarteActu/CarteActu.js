'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { FiArrowRight, FiClock } from 'react-icons/fi'
import { imageParDefaut, images } from '@/data/images'
import { estClose, typeDe, typesActu } from '@/data/types'
import { formatDate } from '@/lib/format'
import { useMouvementReduit } from '@/lib/useMouvementReduit'
import styles from './CarteActu.module.css'

// Carte d'actualité du hub : elle s'incline vers la souris, la photo bouge un peu en sens inverse.
// Chaque carte mène à la page de formulaire de son type (/actualites/<id>/formulaire).
export default function CarteActu({ actu, grande = false }) {
  const carte = useRef(null)
  const reduit = useMouvementReduit()
  const [close, setClose] = useState(actu.statut === 'clos')
  const type = typesActu[typeDe(actu)]
  const Icone = type.icone
  const photo = images[actu.image] || imageParDefaut

  // La date du jour n'est connue qu'une fois la page affichée.
  useEffect(() => setClose(estClose(actu)), [actu])

  function incliner(e) {
    if (reduit || e.pointerType !== 'mouse' || !carte.current) return
    const r = carte.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    const el = carte.current
    el.style.setProperty('--ry', `${(x * 9).toFixed(2)}deg`)
    el.style.setProperty('--rx', `${(-y * 7).toFixed(2)}deg`)
    el.style.setProperty('--px', `${(-x * 14).toFixed(1)}px`)
    el.style.setProperty('--py', `${(-y * 10).toFixed(1)}px`)
  }

  function relacher() {
    const el = carte.current
    if (!el) return
    ;['--rx', '--ry', '--px', '--py'].forEach((v) => el.style.setProperty(v, '0'))
  }

  const detail = actu.brouillon ? null : `/actualites/${actu.id}`
  const formulaire = actu.brouillon ? null : `/actualites/${actu.id}/formulaire`

  return (
    <div className={`${styles.cadre} ${grande ? styles.grandeCadre : ''}`}>
      <article
        ref={carte}
        className={`${styles.carte} ${grande ? styles.grande : ''}`}
        onPointerMove={incliner}
        onPointerLeave={relacher}
        style={{ '--t': type.teinte, '--ts': type.texteSur }}
      >
        <div className={styles.photo}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            quality={85}
            sizes={grande ? '(min-width: 900px) 60vw, 100vw' : '(min-width: 900px) 33vw, 100vw'}
          />
          <span className={styles.type}>
            <Icone size={15} aria-hidden="true" /> {type.label}
          </span>
        </div>

        <div className={styles.texte}>
          <p className="meta">
            {formatDate(actu.date)}
            {actu.limite ? (
              <span className={`${styles.limite} ${close ? styles.limiteClose : ''}`}>
                <FiClock size={14} aria-hidden="true" /> {close ? 'Clôturé' : `Jusqu’au ${formatDate(actu.limite)}`}
              </span>
            ) : null}
          </p>
          <h3>{actu.titre}</h3>
          <p className={styles.resume}>{actu.resume}</p>

          {actu.brouillon ? (
            <span className={styles.brouillon}>Brouillon visible sur votre navigateur</span>
          ) : (
            <div className={styles.actions}>
              {close ? (
                <span className={styles.ferme}>Réponses closes</span>
              ) : (
                <Link href={formulaire} className={`bouton ${styles.cta}`}>
                  {type.bouton} <FiArrowRight aria-hidden="true" />
                </Link>
              )}
              <Link href={detail} className={styles.lire}>
                Lire l’actualité
              </Link>
            </div>
          )}
        </div>
      </article>
    </div>
  )
}
