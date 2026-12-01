import Link from 'next/link'
import PageHeader from '@/components/PageHeader/PageHeader'
import Reveal from '@/components/Reveal/Reveal'
import { domaines, engagements, histoire, missions, motPresidence, valeurs, vision } from '@/data/apropos'
import styles from './apropos.module.css'

export const metadata = { title: 'À propos' }

export default function APropos() {
  return (
    <>
      <PageHeader titre="À propos de l’OIJD, Section CIV" intro="Une jeunesse engagée pour la diplomatie, la coopération et le leadership responsable." />

      <div className="conteneur">
        <section className={styles.bloc}>
          <h2 className="titreSection">Une organisation au service de la jeunesse diplomatique</h2>
          <div className={styles.histoire}>
            {histoire.map((paragraphe) => (
              <p key={paragraphe}>{paragraphe}</p>
            ))}
          </div>
          <div className={styles.trois}>
            {vision.map((v, i) => (
              <Reveal key={v.titre} delay={i * 100}>
                <div className="element">
                  <h3>{v.titre}</h3>
                  <p>{v.texte}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className={styles.bloc}>
          <h2 className="titreSection">Ce que nous faisons</h2>
          <div className="grille">
            {missions.map((m, i) => (
              <Reveal key={m.titre} delay={(i % 4) * 90}>
                <div className="element">
                  <h3>{m.titre}</h3>
                  <p>{m.texte}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className={styles.bloc}>
          <h2 className="titreSection">Domaines d’intervention</h2>
          <ul className={styles.domaines}>
            {domaines.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </section>

        <Reveal>
          <blockquote className={styles.citation}>
            <p>« {motPresidence} »</p>
            <footer>La Présidence, OIJD Section CIV</footer>
          </blockquote>
        </Reveal>

        <section className={styles.bloc}>
          <h2 className="titreSection">Ce qui nous anime</h2>
          <div className="grille">
            {valeurs.map((v, i) => (
              <Reveal key={v.titre} delay={(i % 3) * 90}>
                <div className="element">
                  <h3>{v.titre}</h3>
                  <p>{v.texte}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className={styles.bloc}>
          <h2 className="titreSection">Nos engagements</h2>
          <ul className={styles.engagements}>
            {engagements.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
          <p className={styles.actions}>
            <Link href="/bureau" className="bouton">
              Rencontrer le bureau
            </Link>{' '}
            <Link href="/contact" className="boutonContour">
              Nous contacter
            </Link>
          </p>
        </section>
      </div>
    </>
  )
}