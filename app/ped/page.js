import Image from 'next/image'
import FxHero, { Stats } from '@/components/FxHero/FxHero'
import { ped } from '@/data/netlify'
export const metadata = { title: 'PED 2026-2027' }
export default function Page() {
  return (<>
    <FxHero tag="Programme Émergence Diplomatique · 2026-2027" titre="D’une logique d’activités à une logique d’institution." texte={ped.intro} cta={[['Rejoindre le mouvement', '/adhesion'], ['Nous écrire', '/contact']]} />
    <Stats items={ped.stats} />
    <section className="fx-sec"><div className="conteneur">
      <div className="fx-photo" data-r><Image src="/images/conference-puissance.webp" alt="Conférence OIJD-CIV" fill sizes="100vw" /></div>
    </div></section>
  </>)
}
