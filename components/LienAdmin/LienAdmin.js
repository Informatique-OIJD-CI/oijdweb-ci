import Link from 'next/link'
import { FiLock } from 'react-icons/fi'
import styles from './LienAdmin.module.css'

// Texte du lien (à modifier ici si besoin).
const LIBELLE = 'Espace équipe'

export default function LienAdmin() {
  return (
    // prefetch désactivé : la page /admin est protégée, inutile de la précharger.
    <Link href="/admin" prefetch={false} className={styles.lien}>
      <FiLock aria-hidden="true" size={12} />
      <span>{LIBELLE}</span>
    </Link>
  )
}