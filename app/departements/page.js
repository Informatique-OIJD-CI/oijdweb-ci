import FxHero, { Stats } from '@/components/FxHero/FxHero'
import { departements } from '@/data/departements'
export const metadata = { title: 'Départements' }
export default function Page() {
  return (<>
    <FxHero tag="Départements" titre="Une organisation structurée." texte="Chaque département a des missions claires au service des membres et des partenaires." cta={[['Devenir bénévole', '/benevolat'], ['Adhérer', '/adhesion']]} />
    <Stats items={[[departements.length, 'Départements'], [departements.reduce((n, d) => n + d.missions.length, 0), 'Missions identifiées'], [40, 'Femmes aux postes, au minimum', '%']]} />
    <section className="fx-sec"><div className="conteneur"><div className="fx-grid" style={{ marginTop: 0 }}>
      {departements.map((d, i) => (
        <article key={d.id} className="fx-card" data-r style={{ '--d': `${(i % 3) * 0.08}s` }}>
          <i>{String(i + 1).padStart(2, '0')}</i><h3>{d.nom}</h3><p>{d.resume}</p>
          <div style={{ marginTop: '1rem' }}>{d.missions.map((m) => <span key={m} className="fx-chip" style={{ fontSize: '.85rem', padding: '.35rem .8rem' }}>{m}</span>)}</div>
        </article>))}
    </div></div></section>
  </>)
}
