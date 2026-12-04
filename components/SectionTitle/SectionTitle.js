import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'
import styles from './SectionTitle.module.css'

// Titre de section + phrase d'intro + lien optionnel à droite.
export default function SectionTitle({ titre, intro, lien, texteLien }) {
  return (
    <div className={styles.entete}>
      <div>
        <h2>{titre}</h2>
        {intro ? <p>{intro}</p> : null}
      </div>
      {lien ? (
        <Link href={lien} className={styles.lien}>
          {texteLien} <FiArrowRight aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  )
}