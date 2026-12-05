import { FiCheck } from 'react-icons/fi'
import styles from './Enveloppe3D.module.css'

// Enveloppe en 3D (CSS pur, sans bibliothèque). Elle réagit à l'état du formulaire :
// - repos / erreur : rabat ouvert, la lettre dépasse
// - envoi : la lettre glisse dedans, le rabat se ferme
// - ok : l'enveloppe se scelle et s'envole, le tampon apparaît
// Les mouvements sont coupés si la personne a demandé moins d'animations (globals.css).
export default function Enveloppe3D({ etat = 'repos', destinataire = 'OIJD Côte d’Ivoire' }) {
  const ferme = etat === 'envoi' || etat === 'ok'

  return (
    <div className={styles.scene} data-etat={etat} role="img" aria-label={etat === 'ok' ? 'Message envoyé' : 'Enveloppe prête à partir'}>
      <div className={styles.vol}>
        <div className={styles.enveloppe}>
          <div className={`${styles.lettre} ${ferme ? styles.rentree : ''}`}>
            <span />
            <span />
            <span />
          </div>
          <div className={styles.fond} />
          <div className={styles.devant}>
            <span>{destinataire}</span>
          </div>
          <div className={`${styles.rabat} ${ferme ? styles.rabatFerme : ''}`} />
          <span className={`${styles.tampon} ${etat === 'ok' ? styles.tamponVisible : ''}`} aria-hidden="true">
            <FiCheck size={22} />
          </span>
        </div>
      </div>
      <span className={styles.ombre} aria-hidden="true" />
    </div>
  )
}
