'use client'

import { useEffect, useState } from 'react'
import { actualites } from '@/data/actualites'
import { CLE_BROUILLONS, lireBrouillons } from '@/lib/storage'

// Actualités publiées (data/actualites.js) + brouillons ajoutés depuis /admin sur ce navigateur.
export function useActualites() {
  const [brouillons, setBrouillons] = useState([])

  useEffect(() => {
    setBrouillons(lireBrouillons())
    const maj = (e) => e.key === CLE_BROUILLONS && setBrouillons(lireBrouillons())
    window.addEventListener('storage', maj)
    return () => window.removeEventListener('storage', maj)
  }, [])

  const publiees = actualites.map((a) => ({ ...a, brouillon: false }))
  const locales = brouillons.map((b) => ({ ...b, brouillon: true }))
  return [...locales, ...publiees]
}