'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { FiArrowLeft, FiClock } from 'react-icons/fi'
import Enveloppe3D from '@/components/Enveloppe3D/Enveloppe3D'
import Formulaire from '@/components/Formulaire/Formulaire'
import { imageParDefaut, images } from '@/data/images'
import { site } from '@/data/site'
import { estClose, typesActu } from '@/data/types'
import { formatDate } from '@/lib/format'
import { useMouvementReduit } from '@/lib/useMouvementReduit'
import styles from './ScenePostuler.module.css'

// Page de formulaire d'une actualité, en 3D :
// - à gauche, la carte de l'actualité flotte et suit la souris, au-dessus d'une enveloppe 3D
// - à droite, le formulaire du type (data/types.js), envoyé par e-mail
// - pendant l'envoi la lettre entre dans l'enveloppe, puis l'enveloppe se scelle et s'envole
// Props : actu = { id, type, titre, resume, date, limite, statut, image }
export default function ScenePostuler({ actu }) {
  const scene = useRef(null)
  const reduit = useMouvementReduit()
  const [etat, setEtat] = useState('repos')
  const [close, setClose] = useState(actu.statut === 'clos')

  const type = typesActu[actu.type]
  const Icone = type.icone
  const photo = images[actu.image] || imageParDefaut

  useEffect(() => setClose(estClose(actu)), [actu])

  // Parallaxe : la carte et le mot géant suivent la souris (sans re-rendu).
  function suivre(e) {
    if (reduit || e.pointerType !== 'mouse' || !scene.current) return
    const r = scene.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    const el = scene.current
    el.style.setProperty('--mx', x.toFixed(3))
    el.style.setProperty('--my', y.toFixed(3))
  }

  return (
    <section
      ref={scene}
      className={styles.scene}
      onPointerMove={suivre}
      style={{ '--t': type.teinte, '--ts': type.texteSur }}
    >
      <span className={styles.mot} aria-hidden="true">
        {type.court}
      </span>

      <div className={`conteneur ${styles.grille}`}>
        <aside className={styles.colonne}>
          <Link href={`/actualites/${actu.id}`} className={styles.retour}>
            <FiArrowLeft aria-hidden="true" /> Revenir à l’actualité
          </Link>

          <div className={styles.perspective}>
            <article className={styles.carte}>
              <div className={styles.photo}>
                <Image src={photo.src} alt={photo.alt} fill quality={85} priority sizes="(min-width: 900px) 420px, 100vw" />
                <span className={styles.type}>
                  <Icone size={15} aria-hidden="true" /> {type.label}
                </span>
              </div>
              <div className={styles.texte}>
                <h2>{actu.titre}</h2>
                <p>{actu.resume}</p>
              </div>
            </article>
          </div>

          <div className={styles.enveloppe}>
            <Enveloppe3D etat={etat} destinataire={`${site.nom} ${site.section.replace('Section ', '')}`} />
          </div>
        </aside>

        <div className={styles.formulaire}>
          <h1>{type.titreFormulaire}</h1>
          <p className={`meta ${styles.meta}`}>
            {formatDate(actu.date)}
            {actu.limite ? (
              <span className={close ? styles.clos : styles.limite}>
                <FiClock size={14} aria-hidden="true" /> {close ? 'Clôturé' : `Jusqu’au ${formatDate(actu.limite)}`}
              </span>
            ) : null}
          </p>

          {close ? (
            <div className={styles.fermeture} role="status">
              <p>Les réponses à cette actualité sont closes.</p>
              <p>
                Une question ? Écrivez-nous à <a href={`mailto:${site.email}`}>{site.email}</a> ou consultez{' '}
                <Link href="/actualites">les autres actualités</Link>.
              </p>
            </div>
          ) : (
            <Formulaire type={type.formulaire} actualite={actu.id} onEtat={setEtat} />
          )}
        </div>
      </div>
    </section>
  )
}
