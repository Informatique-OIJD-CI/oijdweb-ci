'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { navigation, site } from '@/data/site'
import styles from './Header.module.css'

export default function Header() {
  const [ouvert, setOuvert] = useState(false)
  const chemin = usePathname()

  return (
    <header className={styles.entete}>
      <div className={`conteneur ${styles.barre}`}>
        <Link href="/" className={styles.marque} onClick={() => setOuvert(false)}>
          <Image src="/logo.svg" alt="" width={48} height={48} unoptimized />
          <span className={styles.nom}>
            <strong>{site.nom}</strong>
            <small>{site.section}</small>
          </span>
        </Link>

        <button
          type="button"
          className={styles.burger}
          aria-expanded={ouvert}
          aria-controls="menu-principal"
          aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOuvert(!ouvert)}
        >
          {ouvert ? <FiX size={26} /> : <FiMenu size={26} />}
        </button>

        <nav
          id="menu-principal"
          aria-label="Navigation principale"
          className={`${styles.menu} ${ouvert ? styles.menuOuvert : ''}`}
        >
          {navigation.map((lien) => (
            <Link
              key={lien.href}
              href={lien.href}
              className={chemin === lien.href ? styles.actif : ''}
              aria-current={chemin === lien.href ? 'page' : undefined}
              onClick={() => setOuvert(false)}
            >
              {lien.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className={styles.ruban} aria-hidden="true" />
    </header>
  )
}