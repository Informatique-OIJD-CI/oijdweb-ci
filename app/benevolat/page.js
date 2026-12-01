import Formulaire from '@/components/Formulaire/Formulaire'
import PageHeader from '@/components/PageHeader/PageHeader'
import { appelsOffres } from '@/data/appels'
import styles from './benevolat.module.css'

export const metadata = { title: 'Bénévolat' }

export default function Benevolat() {
  const appel = appelsOffres.find((a) => a.id === 'volontaires-2026')

  return (
    <>
      <PageHeader titre="Devenir bénévole" intro="Rejoignez les volontaires de l’OIJD et engagez-vous au service de la jeunesse diplomatique." />

      <div className={`conteneur ${styles.page}`}>
        <div>
          <h2>Les volontaires de l’OIJD</h2>
          <p>
            Le volontariat est géré par le département Ressources humaines, avec l’appui de la Vice-présidence chargée de la
            diaspora et de l’engagement bénévole. Choisissez le département qui vous intéresse et dites-nous comment vous
            souhaitez contribuer.
          </p>
          {appel ? (
            <div className="element">
              <h3>{appel.titre}</h3>
              <p>{appel.resume}</p>
              <a href={appel.lien} target="_blank" rel="noopener noreferrer">
                Voir l’appel sur le site officiel
              </a>
            </div>
          ) : null}
        </div>

        <section>
          <h2>Proposer mon aide</h2>
          <Formulaire type="benevolat" />
        </section>
      </div>
    </>
  )
}