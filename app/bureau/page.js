import BureauScene from '@/components/BureauScene/BureauScene'
import PageHeader from '@/components/PageHeader/PageHeader'
import SectionTitle from '@/components/SectionTitle/SectionTitle'
import { bureaux, membres, niveaux } from '@/data/membres'
import styles from './bureau.module.css'

export const metadata = {
  title: 'Le bureau',
  description:
    'Découvrez le bureau de l’OIJD - Section Côte d’Ivoire : la présidence, le secrétariat et les directions.',
}

export default function Bureau() {
  return (
    <>
      <PageHeader
        titre="Le bureau"
        intro="Les membres qui dirigent l’organisation et nos implantations."
        image="rencontre"
      />
      <div className="section conteneur">
        <SectionTitle titre="Le bureau exécutif" />
        <BureauScene membres={membres} niveaux={niveaux} />

        <div className={styles.bureaux}>
          <SectionTitle titre="Nos bureaux" />
          <ul className="liste">
            {bureaux.map((b) => (
              <li key={b.ville} className={styles.bureau}>
                <h3>{b.ville}</h3>
                <p className="meta">
                  {b.pays}, {b.role}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}