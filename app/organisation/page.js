import Image from 'next/image'
import FxHero, { Cartes, Marquee, Stats } from '@/components/FxHero/FxHero'
import { accroche, axes, reseau, stats, valeurs } from '@/data/netlify'
export const metadata = { title: 'L’Organisation' }
export default function Page() {
  return (<>
    <FxHero tag="L’Organisation" titre={accroche.titre} texte={accroche.texte} cta={[['Devenir membre', '/adhesion'], ['Voir la gouvernance', '/gouvernance']]} />
    <Stats items={stats.map((s) => [s.v, s.l, s.s])} />
    <section className="fx-sec"><div className="conteneur">
      <h2 data-r>Qui <em>sommes-nous</em></h2>
      <p className="fx-lead" data-r>L’OIJD est une plateforme internationale d’échanges, de formation et d’action qui donne aux jeunes un espace pour contribuer à un monde plus juste et plus pacifique.</p>
      <Cartes items={valeurs} />
    </div></section>
    <Marquee mots={reseau} />
    <section className="fx-sec"><div className="conteneur">
      <h2 data-r>Quatre axes <em>stratégiques</em></h2>
      <Cartes items={axes.map((a) => [a[1], a[2]])} />
      <div className="fx-photo" data-r><Image src="/images/groupe-jeunes.webp" alt="Jeunes de l’OIJD-CIV" fill sizes="100vw" /></div>
    </div></section>
  </>)
}
