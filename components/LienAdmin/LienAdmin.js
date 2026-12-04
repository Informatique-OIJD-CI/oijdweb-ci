import Link from 'next/link'
import styles from './LienAdmin.module.css'

export default function LienAdmin() {
  return (
    <div className={`conteneur ${styles.bas}`}>
      <Link href="/admin" className={styles.lien}>
        Administration
      </Link>
    </div>
  )
}