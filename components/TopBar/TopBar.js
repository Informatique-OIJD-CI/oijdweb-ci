import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import { site } from '@/data/site'
import styles from './TopBar.module.css'

// Fine bande verte tout en haut : section et coordonnées.
export default function TopBar() {
  return (
    <div className={styles.barre}>
      <div className={`conteneur ${styles.contenu}`}>
        <p className={styles.section}>{site.nomComplet}</p>
        <ul className={styles.liste}>
          <li className={styles.cache}>
            <FiMapPin aria-hidden="true" /> {site.adresse}
          </li>
          <li className={styles.cache}>
            <FiPhone aria-hidden="true" /> {site.telephone}
          </li>
          <li>
            <FiMail aria-hidden="true" /> <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
        </ul>
      </div>
    </div>
  )
}