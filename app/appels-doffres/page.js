import PageHeader from '@/components/PageHeader/PageHeader'
import { appelsOffres } from '@/data/appels'
import { formatDate } from '@/lib/format'
import styles from './appels.module.css'

export const metadata = { title: "Appels d'offres" }

export default function AppelsOffres() {
  return (
    <>
      <PageHeader titre="Appels d'offres" intro="Les consultations et opportunités ouvertes." image="accord" position="50% 30%" />
      <div className="section conteneur">
        {appelsOffres.length === 0 ? <p>Aucun appel d’offres en cours.</p> : null}
        <ul className="liste">
          {appelsOffres.map((a) => (
            <li key={a.id} className={styles.appel}>
              <div>
                <div className={styles.etiquettes}>
                  <span className="puce">{a.type}</span>
                  <span className={`${styles.etat} ${a.statut === 'ouvert' ? styles.ouvert : ''}`}>
                    {a.statut === 'ouvert' ? 'Ouvert' : 'Clos'}
                  </span>
                </div>
                <h2>{a.titre}</h2>
                <p>{a.resume}</p>
                <p className="meta">
                  {a.limite ? `Date limite : ${formatDate(a.limite)}` : 'Date limite à confirmer'}
                </p>
              </div>
              {a.lien ? (
                <a href={a.lien} className="bouton" rel="noopener noreferrer">
                  {a.bouton || 'Télécharger le dossier'}
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
