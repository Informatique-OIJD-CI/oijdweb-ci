import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FiArrowLeft } from 'react-icons/fi'
import { actualites } from '@/data/actualites'
import { imageParDefaut, images } from '@/data/images'
import { formatDate } from '@/lib/format'
import styles from './detail.module.css'

export function generateStaticParams() {
  return actualites.map((a) => ({ id: a.id }))
}

export async function generateMetadata({ params }) {
  const { id } = await params
  const actu = actualites.find((a) => a.id === id)
  return { title: actu ? actu.titre : 'Actualité' }
}

export default async function Detail({ params }) {
  const { id } = await params
  const actu = actualites.find((a) => a.id === id)
  if (!actu) notFound()
  const photo = images[actu.image] || imageParDefaut

  return (
    <article className={`section conteneur ${styles.article}`}>
      <Link href="/actualites" className={styles.retour}>
        <FiArrowLeft aria-hidden="true" /> Toutes les actualités
      </Link>
      <span className="puce">{actu.categorie}</span>
      <h1>{actu.titre}</h1>
      <p className="meta">{formatDate(actu.date)}</p>
      <div className={styles.photo}>
        <Image src={photo.src} alt={photo.alt} fill priority quality={90} sizes="(min-width: 900px) 800px, 100vw" />
      </div>
      {(actu.contenu || [actu.resume]).map((p) => (
        <p key={p}>{p}</p>
      ))}
    </article>
  )
}