import FxHero, { Stats } from '@/components/FxHero/FxHero'
import { Tuile } from '@/components/Immersif/Immersif'
import { departements } from '@/data/departements'
export const metadata = { title: 'Départements' }
const photos = ['atelier-formation', 'conference-puissance', 'groupe-jeunes', 'simulation-diplomatique', 'rencontre-groupe', 'fabrique-diplomatie', 'semaine-zlecaf', 'signature-accord']
export default function Page() {
  return (<>
    <FxHero tag="Départements" titre="Une organisation structurée." texte="Chaque département a des missions claires au service des membres et des partenaires." cta={[['Devenir bénévole', '/benevolat'], ['Adhérer', '/adhesion']]} />
    <Stats items={[[departements.length, 'Départements'], [departements.reduce((n, d) => n + d.missions.length, 0), 'Missions identifiées'], [40, 'Femmes aux postes, au minimum', '%']]} />
    <section className="fx-sec"><div className="conteneur"><div className="tuiles" style={{ marginTop: 0 }}>
      {departements.map((d, i) => (
        <Tuile key={d.id} src={`/images/${photos[i % photos.length]}.webp`} badge={String(i + 1).padStart(2, '0')} titre={d.nom} texte={d.resume}
          extra={<div style={{ marginTop: '.6rem', display: 'flex', flexWrap: 'wrap', gap: '.3rem' }}>{d.missions.slice(0, 3).map((m) => <span key={m} className="puce" style={{ background: 'rgba(255,255,255,.18)', color: '#fff', textTransform: 'none', letterSpacing: 0 }}>{m}</span>)}</div>} />))}
    </div></div></section>
  </>)
}
