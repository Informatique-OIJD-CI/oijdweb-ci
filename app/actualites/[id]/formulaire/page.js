import { notFound } from 'next/navigation'
import FxHero from '@/components/FxHero/FxHero'
import Formulaire from '@/components/Formulaire/Formulaire'
import { actualites } from '@/data/actualites'
import { typeDe, typesActu } from '@/data/types'
export function generateStaticParams() { return actualites.map((a) => ({ id: a.id })) }
export async function generateMetadata({ params }) { const { id } = await params; const a = actualites.find((x) => x.id === id); return { title: a ? typesActu[typeDe(a)].titreFormulaire : 'Formulaire' } }
export default async function Page({ params }) {
  const { id } = await params
  const a = actualites.find((x) => x.id === id)
  if (!a) notFound()
  const t = typesActu[typeDe(a)]
  return (<>
    <FxHero tag={t.label} titre={t.titreFormulaire} texte={a.titre} />
    <section className="fx-sec" style={{ paddingTop: 0 }}><div className="conteneur" style={{ maxWidth: 760 }}><div className="fx-card"><Formulaire type={t.formulaire} actualite={a.id} /></div></div></section>
  </>)
}
