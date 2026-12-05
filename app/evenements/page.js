import Image from 'next/image'
import FxHero from '@/components/FxHero/FxHero'
import { evenements } from '@/data/evenements'
import { imageParDefaut, images } from '@/data/images'
import { formatDate } from '@/lib/format'
export const metadata = { title: 'Événements' }
export default function Page() {
  const liste = [...evenements].sort((a, b) => (a.statut === b.statut ? b.date.localeCompare(a.date) : a.statut === 'avenir' ? -1 : 1))
  return (<>
    <FxHero tag="Événements" titre="Rencontres, forums, formations." texte="Les moments forts de l’OIJD-CIV, à venir et passés." />
    <section className="fx-sec" style={{ paddingTop: 0 }}><div className="conteneur"><div className="fx-grid" style={{ marginTop: 0 }}>
      {liste.map((e, i) => { const ph = images[e.image] || imageParDefaut; return (
        <article key={e.id} className="fx-card" data-r style={{ '--d': `${(i % 3) * 0.08}s` }}>
          <div className="img"><Image src={ph.src} alt={ph.alt} fill sizes="400px" /></div>
          <span className={`etat ${e.statut === 'avenir' ? 'ok' : ''}`}>{e.statut === 'avenir' ? 'À venir' : 'Terminé'}</span>
          <h3 style={{ marginTop: '.8rem' }}>{e.titre}</h3><p>{e.resume}</p><p className="meta" style={{ marginTop: '.8rem' }}>{formatDate(e.date)} · {e.lieu}</p>
        </article>) })}
    </div></div></section>
  </>)
}
