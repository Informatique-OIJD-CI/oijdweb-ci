'use client'

import { useMemo, useState } from 'react'
import CarteActu from '@/components/CarteActu/CarteActu'
import RoueTypes from '@/components/RoueTypes/RoueTypes'
import { typeDe, typesActu } from '@/data/types'
import { useActualites } from '@/lib/useActualites'
import styles from './NewsGrid.module.css'

// Page Actualités : la roue 3D choisit un type (appel d'offres, recrutement, bénévolat…),
// les cartes en dessous s'adaptent. Chaque carte mène à son formulaire.
export default function NewsGrid() {
  const actus = useActualites()
  const [filtre, setFiltre] = useState('tous')

  // Brouillons d'abord (ordre d'ajout), puis les actualités publiées de la plus récente à la plus ancienne.
  const liste = useMemo(() => {
    const brouillons = actus.filter((a) => a.brouillon)
    const publiees = actus.filter((a) => !a.brouillon).sort((a, b) => String(b.date).localeCompare(String(a.date)))
    return [...brouillons, ...publiees]
  }, [actus])

  const comptes = useMemo(() => {
    const c = {}
    liste.forEach((a) => {
      const t = typeDe(a)
      c[t] = (c[t] || 0) + 1
    })
    return c
  }, [liste])

  if (liste.length === 0) return <p>Aucune actualité pour le moment.</p>

  // Si le type choisi n'existe plus (actualité supprimée), on revient à « Tout ».
  const actif = filtre === 'tous' || comptes[filtre] ? filtre : 'tous'
  const visibles = actif === 'tous' ? liste : liste.filter((a) => typeDe(a) === actif)
  const intro = actif === 'tous' ? 'Toutes les actualités, du plus récent au plus ancien.' : typesActu[actif].intro

  return (
    <div className={styles.page}>
      <RoueTypes comptes={comptes} total={liste.length} actif={actif} onChoisir={setFiltre} />

      <p className={styles.resume} role="status">
        {visibles.length} {visibles.length > 1 ? 'actualités' : 'actualité'}. {intro}
      </p>

      {/* La clé relance l'animation d'arrivée à chaque changement de type. */}
      <div key={actif} className={`grille ${styles.cartes}`}>
        {visibles.map((a, i) => (
          <CarteActu key={a.id} actu={a} grande={actif === 'tous' && i === 0} />
        ))}
      </div>
    </div>
  )
}
