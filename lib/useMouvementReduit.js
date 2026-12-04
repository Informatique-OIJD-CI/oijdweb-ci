'use client'

import { useEffect, useState } from 'react'

// Renvoie true si la personne a demandé moins d'animations
// (réglage du téléphone ou de l'ordinateur).
export function useMouvementReduit() {
  const [reduit, setReduit] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduit(preference.matches)
    const maj = () => setReduit(preference.matches)
    preference.addEventListener('change', maj)
    return () => preference.removeEventListener('change', maj)
  }, [])

  return reduit
}
