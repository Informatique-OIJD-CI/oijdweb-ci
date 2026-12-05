import Image from 'next/image'
import Link from 'next/link'
import FxHero, { Titre } from '@/components/FxHero/FxHero'
export const metadata = { title: 'Programmes' }
const liste = [
  ['Programme phare · 01', 'Model of United Nations', 'Simulation nationale des travaux de l’ONU, dans un cadre interculturel. Les étudiants y vivent de l’intérieur les mécanismes diplomatiques internationaux.', ['Négociation', 'Prise de parole', 'Résolutions', 'Leadership'], 'simulation-diplomatique'],
  ['02 · Diplomatie éducative', 'Conférences, forums et tables rondes', 'Rencontres hebdomadaires sur la diplomatie, la paix et la sécurité, la coopération internationale et le rôle de la jeunesse, avec des experts et des diplomates.', [], 'conference-puissance'],
  ['03 · Diplomatie éducative', 'Formations certifiantes', 'Programmes professionnels certifiés en leadership, gouvernance, négociation, résolution de conflits et diplomatie multilatérale.', [], 'atelier-formation'],
  ['04 · Impact communautaire', 'Projets communautaires · 17 ODD', 'Soutien scolaire, mentorat, actions environnementales comme le reboisement, égalité des genres et autonomisation des jeunes filles.', [], 'rencontre-groupe'],
  ['05 · Intégration africaine', 'Programme « Agenda 2063 »', 'Forums et panels sur l’intégration africaine, le panafricanisme et la coopération interafricaine, dans une perspective continentale.', [], 'semaine-zlecaf'],
  ['06 · Impact communautaire', 'Campagnes de sensibilisation citoyenne', 'Actions sur la paix, le civisme, la tolérance et la cohésion sociale, relayées par les réseaux sociaux, les médias et des activités de proximité.', [], 'anniversaire-1-an'],
  ['Rendez-vous annuel · 07', 'Journée d’Intégration des Diplomates Aspirants', 'La JIDA réunit chaque année les membres autour de sujets liés à la diplomatie et accueille officiellement les nouveaux membres.', [], 'groupe-jeunes'],
]
export default function Page() {
  return (<>
    <FxHero tag="Nos programmes" titre="Former, débattre, agir." texte="Des simulations de l’ONU aux projets communautaires, nos programmes relient l’apprentissage de la diplomatie à l’action sur le terrain." cta={[['Participer', '/adhesion'], ['Voir le PED', '/ped']]} />
    <section className="fx-sec" style={{ paddingTop: 0 }}><div className="conteneur">
      {liste.map(([k, t, d, tags, img]) => (
        <article key={t} className="bande">
          <div className="bande-img" data-r><Image src={`/images/${img}.webp`} alt={t} fill sizes="(min-width:800px) 560px,100vw" /><span className="num">{k.split(' · ').find((x) => /^\d/.test(x)) || k.replace(/\D/g, '')}</span></div>
          <div data-r style={{ '--d': '.1s' }}><span className="fx-kicker">{k.replace(/^\d+ · /, '').replace(/ · \d+$/, '')}</span><h2>{t}</h2><p>{d}</p>
            {tags.length ? <div className="bande-tags">{tags.map((x) => <span key={x} className="fx-chip" style={{ margin: 0 }}>{x}</span>)}</div> : null}</div>
        </article>))}
      <div className="fx-band" data-r style={{ marginTop: '3rem' }}><span className="fx-kicker">Programme Émergence Diplomatique</span><h2>24 activités pour 2026-2027</h2><p className="fx-lead">Académie de la Jeunesse Diplomatique, Observatoire, mentorat, expansion territoriale : le PED structure les prochains programmes.</p><div className="fx-cta"><Link href="/ped" className="bouton">Découvrir le PED →</Link></div></div>
    </div></section>
  </>)
}
