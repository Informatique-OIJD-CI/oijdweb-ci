import Image from 'next/image'
import Link from 'next/link'
import * as Icones from 'react-icons/fi'
import Chapitres from '@/components/Chapitres/Chapitres'
import Compteur from '@/components/Compteur/Compteur'
import Cylindre3D from '@/components/Cylindre3D/Cylindre3D'
import EventList from '@/components/EventList/EventList'
import FlipCard from '@/components/FlipCard/FlipCard'
import GlobeScroll from '@/components/GlobeScroll/GlobeScroll'
import HeroCarousel from '@/components/HeroCarousel/HeroCarousel'
import NewsCoverflow from '@/components/NewsCoverflow/NewsCoverflow'
import SectionTitle from '@/components/SectionTitle/SectionTitle'
import { chiffres, motPresident, partenaires, piliers } from '@/data/accueil'
import { appelsOffres } from '@/data/appels'
import { departements } from '@/data/departements'
import { images } from '@/data/images'
import styles from './accueil.module.css'

export default function Accueil() {
  return (
    <>
      <HeroCarousel />

      <section className={styles.chiffres} aria-label="L’OIJD en chiffres">
        <ul className={`conteneur ${styles.chiffresListe}`}>
          {chiffres.map((c) => (
            <li key={c.libelle}>
              <strong>
                <Compteur valeur={c.valeur} />
              </strong>
              <span>{c.libelle}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section conteneur">
        <div className={styles.mission}>
          <div className={styles.cadrePhoto}>
            <Image src={images.rencontre.src} alt={images.rencontre.alt} fill quality={90} sizes="(min-width: 900px) 45vw, 100vw" />
          </div>
          <div>
            <SectionTitle titre="Qui sommes-nous ?" intro="Une jeunesse engagée pour la diplomatie et la coopération." />
            <ul className={styles.piliers}>
              {piliers.map((p) => {
                const Icone = Icones[p.icone] || Icones.FiFlag
                return (
                  <li key={p.titre}>
                    <Icone size={26} aria-hidden="true" />
                    <div>
                      <h3>{p.titre}</h3>
                      <p>{p.texte}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </section>

      <Cylindre3D />

      <GlobeScroll />

      <section className="section section-douce">
        <div className="conteneur">
          <SectionTitle
            titre="Dernières actualités"
            intro="Les communiqués et les temps forts de l’organisation."
            lien="/actualites"
            texteLien="Toutes les actualités"
          />
          <NewsCoverflow limite={5} />
        </div>
      </section>

      <section className="section conteneur">
        <SectionTitle
          titre="Événements"
          intro="Rencontres, conférences et formations."
          lien="/evenements"
          texteLien="Tous les événements"
        />
        <EventList limite={3} />
      </section>

      <Chapitres />

      <section className="section section-douce">
        <div className="conteneur">
          <SectionTitle
            titre="Appels et opportunités"
            intro="Projets, candidatures et volontariats ouverts en ce moment."
            lien="/appels-doffres"
            texteLien="Voir tous les appels"
          />
          <div className="grille">
            {appelsOffres.slice(0, 3).map((a) => (
              <article key={a.id} className={styles.appel}>
                <span className="puce">{a.type}</span>
                <h3>{a.titre}</h3>
                <p>{a.resume}</p>
                <Link href="/appels-doffres" className={styles.appelLien}>
                  {a.bouton}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section conteneur">
        <SectionTitle
          titre="Nos départements"
          intro="Touchez une carte pour la retourner."
          lien="/departements"
          texteLien={`Les ${departements.length} départements`}
        />
        <div className="grille">
          {departements.slice(0, 4).map((d) => (
            <FlipCard key={d.id} titre={d.nom} icone={d.icone} resume={d.resume} details={d.missions} />
          ))}
        </div>
      </section>

      <section className={`section section-douce ${styles.president}`}>
        <figure className={`conteneur ${styles.citation}`}>
          <div className={styles.monogramme} aria-hidden="true">
            AG
          </div>
          <blockquote>{motPresident.texte}</blockquote>
          <figcaption>
            <strong>{motPresident.nom}</strong>
            <span>{motPresident.titre}</span>
          </figcaption>
        </figure>
      </section>

      <section className="section conteneur">
        <SectionTitle titre="Nos partenaires" intro="Ils accompagnent la jeunesse diplomatique." />
        <ul className={`grille ${styles.partenaires}`}>
          {partenaires.map((p) => (
            <li key={p.nom}>
              <strong>{p.nom}</strong>
              <span>{p.type}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.appelFinal}>
        <div className={`conteneur ${styles.appelContenu}`}>
          <h2>Engagez-vous avec l’OIJD</h2>
          <p>Soumettez un dossier, rejoignez nos équipes de bénévoles ou suivez nos programmes.</p>
          <div className={styles.actions}>
            <Link href="/benevolat" className="bouton">
              Devenir bénévole
            </Link>
            <Link href="/appels-doffres" className="bouton bouton-contour">
              Voir les appels
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}