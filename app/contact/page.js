import FxHero from '@/components/FxHero/FxHero'
import FormulairesFlip from '@/components/Formulaire/FormulairesFlip'
export const metadata = { title: 'Contact' }
export default function Page() {
  return (<>
    <FxHero tag="Contact" titre="Parlons-nous." texte="Une question, un partenariat, une demande d’adhésion ? Votre message arrive directement dans la boîte e-mail de l’OIJD-CIV." />
    <section className="fx-sec" style={{ paddingTop: 0 }}><div className="conteneur" style={{ maxWidth: 1040 }}><div data-r><FormulairesFlip /></div></div></section>
  </>)
}
