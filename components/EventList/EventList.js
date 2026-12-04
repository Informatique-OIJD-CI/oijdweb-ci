import Image from 'next/image'
import { FiMapPin } from 'react-icons/fi'
import { evenements } from '@/data/evenements'
import { imageParDefaut, images } from '@/data/images'
import { jourEtMois } from '@/lib/format'
import styles from './EventList.module.css'

// Événements : date en grand à gauche, petite photo à droite. "limite" = nombre max.
export default function EventList({ limite }) {
  const liste = [...evenements]
    .sort((a, b) => (a.statut === b.statut ? new Date(b.date) - new Date(a.date) : a.statut === 'avenir' ? -1 : 1))
    .slice(0, limite)

  return (
    <ul className={`liste ${styles.liste}`}>
      {liste.map((e) => {
        const { jour, mois } = jourEtMois(e.date)
        const photo = images[e.image] || imageParDefaut
        return (
          <li key={e.id} className={`${styles.ligne} ${e.statut === 'avenir' ? styles.avenir : ''}`}>
            <div className={styles.date}>
              <strong>{jour}</strong>
              <span>{mois}</span>
            </div>
            <div className={styles.infos}>
              <span className={styles.statut}>{e.statut === 'avenir' ? 'À venir' : 'Terminé'}</span>
              <h3>{e.titre}</h3>
              <p>{e.resume}</p>
              <p className={styles.lieu}>
                <FiMapPin aria-hidden="true" /> {e.lieu}
              </p>
            </div>
            <div className={styles.photo}>
              <Image src={photo.src} alt={photo.alt} fill quality={90} sizes="(min-width: 700px) 240px, 100vw" />
            </div>
          </li>
        )
      })}
    </ul>
  )
}