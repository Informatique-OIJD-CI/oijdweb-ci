import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'
import { typeDe, typesActu } from '@/data/types'
import { formatDate } from '@/lib/format'
import styles from './CtaActu.module.css'

// Bloc en bas d'une actualité : mène au formulaire du type de l'actualité.
export default function CtaActu({ actu }) {
  const type = typesActu[typeDe(actu)]
  const Icone = type.icone
  const close = actu.statut === 'clos'

  return (
    <aside className={styles.bloc} style={{ '--t': type.teinte, '--ts': type.texteSur }} aria-label="Passer à l’action">
      <span className={styles.icone} aria-hidden="true">
        <Icone size={28} />
      </span>
      <div>
        <h2>{type.titreFormulaire}</h2>
        {actu.limite ? <p className={styles.limite}>Date limite : {formatDate(actu.limite)}</p> : null}
      </div>
      {close ? (
        <span className={styles.ferme}>Réponses closes</span>
      ) : (
        <Link href={`/actualites/${actu.id}/formulaire`} className="bouton">
          {type.bouton} <FiArrowRight aria-hidden="true" style={{ verticalAlign: '-2px' }} />
        </Link>
      )}
    </aside>
  )
}
