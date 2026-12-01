import LienAdmin from '@/components/LienAdmin/LienAdmin'
import Image from 'next/image'
import Link from 'next/link'
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import { liensOpportunites, navigation, site } from '@/data/site'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer>
      <section className={styles.engagement}>
        <div className={`conteneur ${styles.engagementContenu}`}>
          <div>
            <h2>Engagez-vous avec l’OIJD, {site.sectionCourte}</h2>
            <p>Soumettez un dossier, suivez nos actualités ou rejoignez nos programmes. La jeunesse diplomatique se construit avec vous.</p>
          </div>
          <div className={styles.actions}>
            <Link href="/appels-doffres" className="bouton">
              Voir les opportunités
            </Link>
            <Link href="/contact" className="boutonContour">
              Nous contacter
            </Link>
          </div>
        </div>
      </section>

      <div className={styles.ruban} aria-hidden="true" />

      <div className={styles.pied}>
        <div className={`conteneur ${styles.colonnes}`}>
          <div className={styles.marque}>
            <div className={styles.logo}>
              <Image src="/logo.svg" alt="" width={56} height={56} unoptimized />
            </div>
            <strong>{site.nomComplet}</strong>
            <p>{site.section}. Une jeunesse engagée pour la diplomatie, la coopération et le leadership responsable.</p>
          </div>

          <nav aria-label="Explorer">
            <h3>Explorer</h3>
            <ul>
              {navigation.map((lien) => (
                <li key={lien.href}>
                  <Link href={lien.href}>{lien.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Opportunités">
            <h3>Opportunités</h3>
            <ul>
              {liensOpportunites.map((lien) => (
                <li key={lien.href}>
                  <Link href={lien.href}>{lien.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3>Contact</h3>
            <ul className={styles.coordonnees}>
              <li>
                <FiMapPin aria-hidden="true" />
                <span>{site.adresse}</span>
              </li>
              <li>
                <FiMail aria-hidden="true" />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <FiPhone aria-hidden="true" />
                <span>{site.telephone}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bas}>
          <div className={`conteneur ${styles.basContenu}`}>
            <p>© 2026 {site.nom}, {site.sectionCourte}. Tous droits réservés.</p>
            <p>Site provisoire, en attendant la version définitive. <LienAdmin /></p>
          </div>
        </div>
      </div>
    </footer>
  )
}