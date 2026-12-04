import Image from 'next/image'
import { images } from '@/data/images'
import styles from './PageHeader.module.css'

// Bandeau en haut de chaque page. "image" = clé de data/images.js (facultatif).
export default function PageHeader({ titre, intro, image, position = '50% 40%' }) {
  const photo = image ? images[image] : null

  return (
    <section className={`${styles.bandeau} ${photo ? styles.avecImage : ''}`}>
      {photo ? (
        <Image
          src={photo.src}
          alt=""
          fill
          priority
          quality={90}
          sizes="100vw"
          className={styles.image}
          style={{ objectPosition: position }}
        />
      ) : null}
      <div className={`conteneur ${styles.texte}`}>
        <h1>{titre}</h1>
        {intro ? <p>{intro}</p> : null}
      </div>
    </section>
  )
}