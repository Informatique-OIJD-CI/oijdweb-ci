'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { navigation, site } from '@/data/site'

export default function Header() {
  const [ouvert, setOuvert] = useState(false)
  const liens = navigation.filter((l) => l.href !== '/adhesion')
  return (
    <header className="nav">
      <div className="nav-in">
        <Link href="/" className="nav-logo" onClick={() => setOuvert(false)}>
          <Image src="/logo-emblem.png" alt="" width={44} height={32} priority />
          <span>{site.nom}<small>SECTION CIV</small></span>
        </Link>
        <nav aria-label="Navigation principale" className={`nav-links ${ouvert ? 'open' : ''}`}>
          {liens.map((l) => <Link key={l.href} href={l.href} onClick={() => setOuvert(false)}>{l.label}</Link>)}
          <Link href="/adhesion" onClick={() => setOuvert(false)} style={{ color: '#ff7a00' }}>Adhérer</Link>
        </nav>
        <Link href="/adhesion" className="nav-cta">Adhérer</Link>
        <button type="button" className="nav-burger" aria-expanded={ouvert} aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => setOuvert(!ouvert)}>
          {ouvert ? <FiX size={26} /> : <FiMenu size={26} />}
        </button>
      </div>
    </header>
  )
}
