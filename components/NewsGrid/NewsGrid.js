'use client'

import NewsCard from '@/components/NewsCard/NewsCard'
import { useActualites } from '@/lib/useActualites'
import styles from './NewsGrid.module.css'

// Page Actualités : la plus récente en grand, les autres en grille.
export default function NewsGrid() {
  const actus = useActualites()
  if (actus.length === 0) return <p>Aucune actualité pour le moment.</p>
  const [une, ...autres] = actus

  return (
    <div className={styles.page}>
      <NewsCard actu={une} grande />
      {autres.length > 0 && (
        <div className="grille">
          {autres.map((a) => (
            <NewsCard key={a.id} actu={a} />
          ))}
        </div>
      )}
    </div>
  )
}