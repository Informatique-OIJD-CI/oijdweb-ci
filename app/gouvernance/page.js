import Image from 'next/image'
import FxHero, { Stats } from '@/components/FxHero/FxHero'
import { bureaux, membres, niveaux } from '@/data/membres'
export const metadata = { title: 'Gouvernance' }
export default function Page() {
  return (<>
    <FxHero tag="Gouvernance" titre="Une vision, deux échelles." texte="Présidence internationale et présidence de la Section Côte d’Ivoire : passer d’une logique d’activités à une logique d’institution." />
    <Stats items={[[2, 'Présidences'], [membres.length, 'Membres du bureau'], [bureaux.length, 'Implantations'], [40, 'De femmes aux postes, au minimum', '%']]} />
    {Object.entries(niveaux).map(([cle, nom]) => (
      <section key={cle} className="fx-sec" style={{ paddingBlock: '2rem' }}><div className="conteneur">
        <h2 data-r style={{ fontSize: 'clamp(1.6rem,3.5vw,2.4rem)' }}>{nom}</h2>
        <div className="fx-grid" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(230px,1fr))' }}>
          {membres.filter((m) => m.niveau === cle).map((m, i) => (
            <article key={m.id} className="fx-card" data-r style={{ '--d': `${(i % 4) * 0.08}s`, padding: 0, overflow: 'hidden' }}>
              <div style={{ position: 'relative', aspectRatio: '4/5' }}><Image src={m.photo} alt={m.nom} fill sizes="260px" style={{ objectFit: 'cover' }} /></div>
              <div style={{ padding: '1.2rem' }}><h3 style={{ fontSize: '1.1rem', margin: 0 }}>{m.nom}</h3><p style={{ margin: '.3rem 0 0', fontSize: '.9rem' }}>{m.fonction}</p></div>
            </article>))}
        </div>
      </div></section>))}
    <section className="fx-sec"><div className="conteneur">
      <h2 data-r>Présence en <em>Côte d’Ivoire</em></h2>
      <div data-r>{bureaux.map((b) => <span key={b.ville} className="fx-chip"><b style={{ color: '#fff' }}>{b.ville}</b> · {b.role.split(',')[0]}</span>)}</div>
    </div></section>
  </>)
}
