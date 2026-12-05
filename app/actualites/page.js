import Image from 'next/image'
import Link from 'next/link'
import FxHero from '@/components/FxHero/FxHero'
import { actualites } from '@/data/actualites'
import { imageParDefaut, images } from '@/data/images'
import { typeDe, typesActu } from '@/data/types'
import { formatDate } from '@/lib/format'
export const metadata = { title: 'Actualités' }
export default function Page() {
  return (<>
    <FxHero tag="Actualités" titre="Ce qui se passe à l’OIJD." texte="Appels, recrutements, événements et communiqués de la Section Côte d’Ivoire." />
    <section className="fx-sec" style={{ paddingTop: 0 }}><div className="conteneur"><div className="fx-grid" style={{ marginTop: 0 }}>
      {actualites.map((a, i) => { const ph = images[a.image] || imageParDefaut; return (
        <article key={a.id} className="fx-card" data-r style={{ '--d': `${(i % 3) * 0.08}s` }}>
          <Link href={`/actualites/${a.id}`} className="plein" aria-label={a.titre} />
          <div className="img"><Image src={ph.src} alt={ph.alt} fill sizes="400px" /></div>
          <span className="puce">{typesActu[typeDe(a)].label}</span><h3>{a.titre}</h3><p>{a.resume}</p><p className="meta" style={{ marginTop: '.8rem' }}>{formatDate(a.date)}</p>
        </article>) })}
    </div></div></section>
  </>)
}
