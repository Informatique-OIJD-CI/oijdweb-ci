import FxHero from '@/components/FxHero/FxHero'
import { Tuile } from '@/components/Immersif/Immersif'
import { actualites } from '@/data/actualites'
import { imageParDefaut, images } from '@/data/images'
import { typeDe, typesActu } from '@/data/types'
import { formatDate } from '@/lib/format'
export const metadata = { title: 'Actualités' }
export default function Page() {
  return (<>
    <FxHero tag="Actualités" titre="Ce qui se passe à l’OIJD." texte="Appels, recrutements, événements et communiqués de la Section Côte d’Ivoire." />
    <section className="fx-sec" style={{ paddingTop: 0 }}><div className="conteneur"><div className="tuiles" style={{ marginTop: 0 }}>
      {actualites.map((a, i) => { const ph = images[a.image] || imageParDefaut; return (
        <Tuile key={a.id} href={`/actualites/${a.id}`} large={i === 0} src={ph.src} alt={ph.alt} badge={typesActu[typeDe(a)].label} titre={a.titre} texte={`${formatDate(a.date)} · ${a.resume}`} visible={i === 0} />) })}
    </div></div></section>
  </>)
}
