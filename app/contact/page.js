import FxHero from '@/components/FxHero/FxHero'
import Formulaire from '@/components/Formulaire/Formulaire'
import { site } from '@/data/site'
export const metadata = { title: 'Contact' }
export default function Page() {
  return (<>
    <FxHero tag="Contact" titre="Parlons-nous." texte="Une question, un projet de partenariat, une demande d’information ? Votre message arrive directement dans la boîte e-mail de l’OIJD-CIV." />
    <section className="fx-sec" style={{ paddingTop: 0 }}><div className="conteneur fx-split">
      <div>
        {[['E-mail', site.email, `mailto:${site.email}`], ['Téléphone', site.telephone, `tel:${site.telephone.replace(/\s/g, '')}`], ['Siège', site.adresse]].map(([t, v, h]) => (
          <div key={t} className="fx-card" data-r style={{ marginBottom: '1rem' }}><span className="fx-kicker">{t}</span>{h ? <a href={h} style={{ fontSize: '1.1rem', color: '#06210f', fontWeight: 700 }}>{v}</a> : <p style={{ color: '#06210f', fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>{v}</p>}</div>))}
      </div>
      <div className="fx-card" data-r><Formulaire type="contact" /></div>
    </div></section>
  </>)
}
