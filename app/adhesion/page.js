import FxHero from '@/components/FxHero/FxHero'
import Formulaire from '@/components/Formulaire/Formulaire'
import { tarifs } from '@/data/netlify'
import { site } from '@/data/site'
export const metadata = { title: 'Adhésion' }
export default function Page() {
  return (<>
    <FxHero tag="Adhésion" titre="Rejoignez la jeunesse diplomatique." texte="Étudiants, jeunes professionnels, passionnés de relations internationales : l’OIJD-CIV vous ouvre ses formations, ses simulations et son réseau." />
    <section className="fx-sec" id="formulaire"><div className="conteneur fx-split">
      <div>
        {tarifs.map(([p, u, l]) => <div key={l} data-r style={{ marginBottom: '2rem' }}><div className="fx-price">{p}<small>{u}</small></div><p>{l}</p></div>)}
        <p data-r>Une question ? <a href={`mailto:${site.email}`}>{site.email}</a> · {site.telephone}</p>
      </div>
      <div className="fx-card" data-r><Formulaire type="adhesion" /></div>
    </div></section>
  </>)
}
