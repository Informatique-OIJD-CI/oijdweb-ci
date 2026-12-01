import NewsBoard from '@/components/NewsBoard/NewsBoard'
import PageHeader from '@/components/PageHeader/PageHeader'
import { activites } from '@/data/activites'
import { formatDate } from '@/lib/format'

export const metadata = { title: 'Actualités et activités' }

export default function Actualites() {
  return (
    <>
      <PageHeader titre="Actualités et activités" intro="Les communiqués, événements et actions de l’organisation." />
      <div className="conteneur">
        <h2 className="titreSection">Actualités</h2>
        <div style={{ marginTop: '1.5rem' }}>
          <NewsBoard />
        </div>

        <h2 className="titreSection" style={{ marginTop: '3.5rem' }}>
          Activités
        </h2>
        <ul className="liste" style={{ marginTop: '1.5rem' }}>
          {activites.map((a) => (
            <li key={a.id} className="element">
              <h3>{a.titre}</h3>
              <p className="meta">
                <span className={a.statut === 'realisee' ? 'badge badgeOuvert' : 'badge'}>
                  {a.statut === 'realisee' ? 'Réalisée' : 'Prévue'}
                </span>{' '}
                {formatDate(a.date)}, {a.lieu}
              </p>
              <p>{a.resume}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}