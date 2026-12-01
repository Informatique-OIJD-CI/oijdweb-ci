'use client'

import { useEffect, useState } from 'react'
import { actualites } from '@/data/actualites'
import { formatDate } from '@/lib/format'
import { CLE_BROUILLONS, lireBrouillons } from '@/lib/storage'

// Liste des actualités = fichier data/actualites.js + brouillons de l'admin (sur ce navigateur).
export default function NewsBoard({ limite }) {
  const [brouillons, setBrouillons] = useState([])

  useEffect(() => {
    setBrouillons(lireBrouillons())
    const maj = (e) => e.key === CLE_BROUILLONS && setBrouillons(lireBrouillons())
    window.addEventListener('storage', maj)
    return () => window.removeEventListener('storage', maj)
  }, [])

  const toutes = [...brouillons, ...actualites].slice(0, limite)

  if (toutes.length === 0) {
    return <p>Aucune actualité pour le moment.</p>
  }

  return (
    <ul className="liste">
      {toutes.map((a) => (
        <li key={a.id} className="element">
          <h3>{a.titre}</h3>
          <p className="meta">{formatDate(a.date)}</p>
          <p>{a.resume}</p>
        </li>
      ))}
    </ul>
  )
}