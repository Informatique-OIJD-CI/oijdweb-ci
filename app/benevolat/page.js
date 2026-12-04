import Image from 'next/image'
import PageHeader from '@/components/PageHeader/PageHeader'
import { missionsBenevolat } from '@/data/appels'
import { imageParDefaut, images } from '@/data/images'
import { site } from '@/data/site'
import styles from './benevolat.module.css'

export const metadata = { title: 'Bénévolat' }

export default function Benevolat() {
  return (
    <>
      <PageHeader
        titre="Devenir bénévole"
        intro="Donnez du temps et des compétences à la jeunesse diplomatique."
        image="groupe"
        position="50% 35%"
      />
      <div className="section conteneur">
        <div className="grille">
          {missionsBenevolat.map((m) => {
            const photo = images[m.image] || imageParDefaut
            return (
              <article key={m.id} className={styles.mission}>
                <div className={styles.photo}>
                  <Image src={photo.src} alt={photo.alt} fill quality={90} sizes="(min-width: 900px) 33vw, 100vw" />
                </div>
                <div className={styles.texte}>
                  <h2>{m.titre}</h2>
                  <p>{m.detail}</p>
                </div>
              </article>
            )
          })}
        </div>
        <p className={styles.appel}>
          <a className="bouton" href={`mailto:${site.email}?subject=Candidature bénévole`}>
            Proposer mon aide
          </a>
        </p>
      </div>
    </>
  )
}