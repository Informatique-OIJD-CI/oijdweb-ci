import Image from 'next/image'
import FxHero, { Cartes, Marquee, Stats } from '@/components/FxHero/FxHero'
import { partenairesNet, programmes } from '@/data/netlify'
export const metadata = { title: 'Programmes' }
export default function Page() {
  return (<>
    <FxHero tag="Nos programmes" titre="Model of United Nations" texte="Une simulation nationale des travaux de l’ONU, où les étudiants vivent de l’intérieur les mécanismes diplomatiques internationaux." cta={[['Participer', '/adhesion'], ['Voir le PED', '/ped']]} />
    <Marquee mots={['Négociation', 'Prise de parole', 'Résolutions', 'Leadership']} />
    <Stats items={[[7, 'Programmes'], [17, 'Objectifs de Développement Durable'], [2063, 'Agenda africain']]} />
    <section className="fx-sec"><div className="conteneur">
      <h2 data-r>Sept façons <em>d’agir</em></h2>
      <Cartes items={programmes} />
      <div className="fx-photo" data-r><Image src="/images/simulation-diplomatique.webp" alt="Simulation diplomatique" fill sizes="100vw" /></div>
    </div></section>
    <section className="fx-sec"><div className="conteneur">
      <h2 data-r>Ils nous font <em>confiance</em></h2>
      <div data-r>{partenairesNet.map((p) => <span key={p} className="fx-chip">{p}</span>)}</div>
    </div></section>
  </>)
}
