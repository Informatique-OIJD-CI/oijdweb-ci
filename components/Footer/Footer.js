import Image from 'next/image'
import Link from 'next/link'
import { FiMail, FiMapPin } from 'react-icons/fi'
import LienAdmin from '@/components/LienAdmin/LienAdmin'
import { navigation, site } from '@/data/site'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.pied}>
      <div className={`conteneur ${styles.colonnes}`}>
        <div>
          <Image src="/logo-emblem.png" alt="" width={110} height={79} className={styles.logo} />
          <strong>{site.nomComplet}</strong>
          <p>{site.section}</p>
        </div>

        <nav aria-label="Pied de page">
          {navigation.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div>
          <p className={styles.ligne}>
            <FiMapPin aria-hidden="true" /> {site.ville}
          </p>
          <p className={styles.ligne}>
            <FiMail aria-hidden="true" /> <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p className={styles.note}>Site provisoire, en attendant la version définitive.</p>
        </div>
      </div>

      <LienAdmin />
    </footer>
  )
}