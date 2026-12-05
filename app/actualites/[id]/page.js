import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { actualites } from '@/data/actualites'
import { imageParDefaut, images } from '@/data/images'
import { estClose, typeDe, typesActu } from '@/data/types'
import { formatDate } from '@/lib/format'
export function generateStaticParams() { return actualites.map((a) => ({ id: a.id })) }
export async function generateMetadata({ params }) { const { id } = await params; const a = actualites.find((x) => x.id === id); return { title: a ? a.titre : 'Actualité' } }
export default async function Detail({ params }) {
  const { id } = await params
  const a = actualites.find((x) => x.id === id)
  if (!a) notFound()
  const ph = images[a.image] || imageParDefaut, t = typesActu[typeDe(a)], close = estClose(a)
  return (
    <article className="fx-sec" style={{ paddingTop: '9rem' }}><div className="conteneur" style={{ maxWidth: 860 }}>
      <Link href="/actualites" className="bouton-contour">← Toutes les actualités</Link>
      <div style={{ marginTop: '2rem' }}><span className="puce">{t.label}</span></div>
      <h1 style={{ fontSize: 'clamp(1.9rem,4.5vw,3.2rem)', margin: '1rem 0' }}>{a.titre}</h1>
      <p className="meta">{formatDate(a.date)}{a.limite ? ` · Date limite : ${formatDate(a.limite)}` : ''}</p>
      <div className="fx-photo"><Image src={ph.src} alt={ph.alt} fill priority sizes="860px" /></div>
      <div style={{ marginTop: '2rem', fontSize: '1.05rem' }}>{(a.contenu || [a.resume]).map((p) => <p key={p} style={{ color: '#2b3f33', maxWidth: 'none' }}>{p}</p>)}</div>
      {close ? <p className="etat">Candidatures closes</p> : <Link href={`/actualites/${a.id}/formulaire`} className="bouton">{t.bouton} →</Link>}
    </div></article>
  )
}
