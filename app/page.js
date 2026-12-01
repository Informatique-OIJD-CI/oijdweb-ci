import Link from 'next/link'
import Carrousel3D from '@/components/Carrousel3D/Carrousel3D'
import Hero from '@/components/Hero/Hero'
import NewsBoard from '@/components/NewsBoard/NewsBoard'
import Parcours from '@/components/Parcours/Parcours'
import Reveal from '@/components/Reveal/Reveal'
import { departements } from '@/data/departements'
import { partenaires } from '@/data/partenaires'
import styles from './accueil.module.css'

export default function Accueil() {
  return (
    <>
      <Hero />
      <Parcours />

      <section className={styles.salle}>
        <div className="conteneur">
          <Reveal>
            <div className={styles.entete}>
              <h2 className="titreSection">Nos départements</h2>
              <Link href="/departements" className="lienFleche">
                Voir tous les départements
              </Link>
            </div>
          </Reveal>
        </div>
        <Carrousel3D elements={departements} />
      </section>

      <section className={`conteneur ${styles.section}`}>
        <Reveal>
          <div className={styles.entete}>
            <h2 className="titreSection">Dernières actualités</h2>
            <Link href="/actualites" className="lienFleche">
              Toutes les actualités
            </Link>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <NewsBoard limite={3} />
        </Reveal>
      </section>

      <section className={`conteneur ${styles.section}`}>
        <div className={styles.appels}>
          <Reveal>
            <div className={styles.appelOrange}>
              <h3>Appels et opportunités</h3>
              <p>Appels à projets, candidatures, offres, concours et programmes de formation : trouvez celui qui vous correspond.</p>
              <Link href="/appels-doffres" className="boutonBlanc">
                Voir les opportunités
              </Link>
            </div>
          </Reveal>
          <Reveal delay={140}>
            <div className={styles.appelVert}>
              <h3>Devenir bénévole</h3>
              <p>Rejoignez les volontaires de l’OIJD et engagez-vous au service de la jeunesse diplomatique.</p>
              <Link href="/benevolat" className="boutonBlanc">
                Je m’engage
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={`conteneur ${styles.section}`}>
        <Reveal>
          <h2 className="titreSection">Ils nous accompagnent</h2>
          <p className={styles.intro}>Institutions, ONG et organisations qui soutiennent la jeunesse diplomatique.</p>
        </Reveal>
        <div className="grille">
          {partenaires.map((p, i) => (
            <Reveal key={p.nom} delay={i * 90}>
              <div className="element">
                <h3>{p.nom}</h3>
                <p className="meta">{p.type}</p>
                <p>{p.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}