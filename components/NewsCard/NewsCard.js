import Image from 'next/image'
import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'
import { imageParDefaut, images } from '@/data/images'
import { typeDe, typesActu } from '@/data/types'
import { formatDate } from '@/lib/format'
import styles from './NewsCard.module.css'

// Carte d'actualité : photo bien visible, texte en dessous.
// "grande" = version large (actualité à la une). "actif" = false rend le lien non focalisable.
export default function NewsCard({ actu, grande = false, actif = true }) {
  const photo = images[actu.image] || imageParDefaut
  const lien = actu.brouillon ? null : `/actualites/${actu.id}`

  return (
    <article className={`${styles.carte} ${grande ? styles.grande : ''}`}>
      <div className={styles.photo}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          quality={90}
          sizes={grande ? '(min-width: 900px) 60vw, 100vw' : '(min-width: 900px) 33vw, 100vw'}
        />
        <span className={`puce ${styles.categorie}`}>{typesActu[typeDe(actu)].label}</span>
      </div>

      <div className={styles.texte}>
        <p className="meta">{formatDate(actu.date)}</p>
        <h3>{actu.titre}</h3>
        <p>{actu.resume}</p>
        {lien ? (
          <Link href={lien} className={styles.lien} tabIndex={actif ? 0 : -1}>
            Lire plus <FiArrowRight aria-hidden="true" />
          </Link>
        ) : (
          <span className={styles.brouillon}>Brouillon visible sur votre navigateur</span>
        )}
      </div>
    </article>
  )
}