import Link from 'next/link'
import FxHero, { Stats } from '@/components/FxHero/FxHero'
import { appelsOffres } from '@/data/appels'
import { formatDate } from '@/lib/format'
export const metadata = { title: 'Appels et opportunités' }
export default function Page() {
  const ouverts = appelsOffres.filter((a) => a.statut === 'ouvert').length
  return (<>
    <FxHero tag="Appels & opportunités" titre="Saisissez votre chance." texte="Projets, candidatures, formations et volontariats ouverts aux jeunes." />
    <Stats items={[[ouverts, 'Appels ouverts'], [appelsOffres.length, 'Appels publiés'], [3, 'Formations certifiantes']]} />
    <section className="fx-sec"><div className="conteneur"><div className="fx-rows" style={{ marginTop: 0 }}>
      {appelsOffres.length === 0 ? <p>Aucun appel en cours.</p> : null}
      {appelsOffres.map((a, i) => (
        <Link key={a.id} href={a.lien || '/contact'} className="fx-row" data-r>
          <span>{String(i + 1).padStart(2, '0')}</span>
          <div><span className="puce">{a.type}</span> <span className={`etat ${a.statut === 'ouvert' ? 'ok' : ''}`}>{a.statut === 'ouvert' ? 'Ouvert' : 'Clos'}</span>
            <h3 style={{ marginTop: '.6rem' }}>{a.titre}</h3><p>{a.resume}</p><p className="meta">{a.limite ? `Date limite : ${formatDate(a.limite)}` : 'Date limite à confirmer'}</p></div>
          <span className="bouton">{a.bouton || 'Voir'}</span>
        </Link>))}
    </div></div></section>
  </>)
}
