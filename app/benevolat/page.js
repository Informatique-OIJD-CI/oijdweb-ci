import Image from 'next/image'
import FxHero, { Stats } from '@/components/FxHero/FxHero'
import Formulaire from '@/components/Formulaire/Formulaire'
import { missionsBenevolat } from '@/data/appels'
import { imageParDefaut, images } from '@/data/images'
export const metadata = { title: 'Bénévolat' }
export default function Page() {
  return (<>
    <FxHero tag="Bénévolat" titre="Donnez du temps. Gagnez en impact." texte="Mettez vos compétences au service de la jeunesse diplomatique." />
    <Stats items={[[missionsBenevolat.length, 'Missions ouvertes'], [8, 'Départements'], [4, 'Ambassades régionales']]} />
    <section className="fx-sec"><div className="conteneur">
      <div className="fx-grid" style={{ marginTop: 0 }}>{missionsBenevolat.map((m, i) => { const ph = images[m.image] || imageParDefaut; return (
        <article key={m.id} className="fx-card" data-r style={{ '--d': `${(i % 3) * 0.08}s` }}><div className="img"><Image src={ph.src} alt={ph.alt} fill sizes="400px" /></div><h3>{m.titre}</h3><p>{m.detail}</p></article>) })}</div>
      <div className="fx-card" data-r style={{ marginTop: '3rem', maxWidth: 820 }}><h2 style={{ fontSize: '1.6rem' }}>Proposer mon aide</h2><Formulaire type="benevolat" /></div>
    </div></section>
  </>)
}
