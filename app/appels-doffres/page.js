import Link from 'next/link'
import Formulaire from '@/components/Formulaire/Formulaire'
import PageHeader from '@/components/PageHeader/PageHeader'
import Reveal from '@/components/Reveal/Reveal'
import { appelsOffres } from '@/data/appels'
import styles from './appels.module.css'

export const metadata = { title: 'Appels et opportunités' }

const STATUTS = { ouvert: 'Ouvert', resultats: 'Résultats publiés', clos: 'Clos' }

export default function Appels() {
  return (
    <>
      <PageHeader
        titre="Appels et opportunités"
        intro="Appels à projets, candidatures, offres, concours, volontariats et programmes de formation."
      />

      <div className="conteneur">
        {appelsOffres.length === 0 ? <p>Aucun appel en cours.</p> : null}
        <ul className="liste">
          {appelsOffres.map((a, i) => (
            <li key={a.id}>
              <Reveal delay={(i % 3) * 80}>
                <div className="element">
                  <h3>{a.titre}</h3>
                  <p className="meta">
                    <span className={a.statut === 'ouvert' ? 'badge badgeOuvert' : 'badge'}>{STATUTS[a.statut]}</span>{' '}
                    {a.type}, {a.departement}
                  </p>
                  <p>{a.resume}</p>
                  <Link href={a.lien}>{a.action}</Link>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <section id="question" className={styles.contact}>
          <h2 className="titreSection">Une question sur un appel ?</h2>
          <p>Écrivez-nous en indiquant l’appel concerné : le département responsable vous répondra.</p>
          <Formulaire type="appel" />
        </section>
      </div>
    </>
  )
}