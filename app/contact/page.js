import { FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import Formulaire from '@/components/Formulaire/Formulaire'
import PageHeader from '@/components/PageHeader/PageHeader'
import { site } from '@/data/site'
import styles from './contact.module.css'

export const metadata = { title: 'Contact' }

export default function Contact() {
  return (
    <>
      <PageHeader titre="Nous contacter" intro="Une question, un projet de partenariat, une demande d’information ? Écrivez-nous." />

      <div className={`conteneur ${styles.page}`}>
        <aside className={styles.infos}>
          <h2>Coordonnées</h2>
          <ul>
            <li>
              <FiMapPin aria-hidden="true" />
              <span>
                <strong>Adresse</strong>
                {site.adresse}
              </span>
            </li>
            <li>
              <FiMail aria-hidden="true" />
              <span>
                <strong>E-mail</strong>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </span>
            </li>
            <li>
              <FiPhone aria-hidden="true" />
              <span>
                <strong>Téléphone</strong>
                {site.telephone}
              </span>
            </li>
            <li>
              <FiClock aria-hidden="true" />
              <span>
                <strong>Délai de réponse</strong>
                Nous répondons dès que possible.
              </span>
            </li>
          </ul>
        </aside>

        <section>
          <h2>Écrivez-nous</h2>
          <Formulaire type="contact" />
        </section>
      </div>
    </>
  )
}