'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { navigation, site } from '@/data/site'
import styles from './Header.module.css'

export default function Header() {
  const [ouvert, setOuvert] = useState(false)

  return (
    <header className={styles.entete}>
      <div className={`conteneur ${styles.barre}`}>
        <Link href="/" className={styles.marque} onClick={() => setOuvert(false)}>
          <Image src="/logo-emblem.png" alt="" width={64} height={46} />
          <span>
            {site.nom}
            <small>Section CIV</small>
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
            <Link key={lien.href} href={lien.href} onClick={() => setOuvert(false)}>
              {lien.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className={styles.ruban} aria-hidden="true" />
    </header>
  )
}
