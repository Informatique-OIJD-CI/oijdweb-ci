import FxHero from '@/components/FxHero/FxHero'
import { Tuile } from '@/components/Immersif/Immersif'
import { evenements } from '@/data/evenements'
import { imageParDefaut, images } from '@/data/images'
import { formatDate } from '@/lib/format'
export const metadata = { title: 'Événements' }
export default function Page() {
  const liste = [...evenements].sort((a, b) => (a.statut === b.statut ? b.date.localeCompare(a.date) : a.statut === 'avenir' ? -1 : 1))
  return (<>
    <FxHero tag="Événements" titre="Rencontres, forums, formations." texte="Les moments forts de l’OIJD-CIV, à venir et passés." />
    <section className="fx-sec" style={{ paddingTop: 0 }}><div className="conteneur"><div className="tuiles" style={{ marginTop: 0 }}>
      {liste.map((e, i) => { const ph = images[e.image] || imageParDefaut; return (
        <Tuile key={e.id} large={i === 0} visible src={ph.src} alt={ph.alt} badge={e.statut === 'avenir' ? 'À venir' : 'Terminé'} titre={e.titre} texte={`${formatDate(e.date)} · ${e.lieu}`} />) })}
    </div></div></section>
  </>)
}
