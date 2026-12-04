import FlipCard from '@/components/FlipCard/FlipCard'
import PageHeader from '@/components/PageHeader/PageHeader'
import SectionTitle from '@/components/SectionTitle/SectionTitle'
import { bureaux, membres } from '@/data/membres'
import styles from './bureau.module.css'

export const metadata = { title: 'Bureau' }

export default function Bureau() {
  return (
    <>
      <PageHeader titre="Le bureau" intro="Les membres qui dirigent l’organisation et nos implantations." image="rencontre" />
      <div className="section conteneur">
        <SectionTitle titre="Membres du bureau" />
        <div className="grille">
          {membres.map((m) => (
            <FlipCard key={m.poste} titre={m.poste} icone="FiUser" resume={m.mission} details={[m.nom]} />
          ))}
        </div>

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