import FlipCard from '@/components/FlipCard/FlipCard'
import PageHeader from '@/components/PageHeader/PageHeader'
import Reveal from '@/components/Reveal/Reveal'
import { bureaux, groupes } from '@/data/membres'
import { initiales } from '@/lib/format'

export const metadata = { title: 'Bureau exécutif' }

export default function Bureau() {
  return (
    <>
      <PageHeader titre="Bureau exécutif" intro="Les femmes et les hommes qui dirigent et animent l’OIJD, Section CIV. Touchez une carte pour voir leur fonction." />
      <div className="conteneur">
        {groupes.map((groupe) => (
          <section key={groupe.titre} style={{ marginBottom: '3rem' }}>
            <h2>{groupe.titre}</h2>
            {groupe.intro ? <p>{groupe.intro}</p> : null}
            <div className="grille">
              {groupe.membres.map((m, i) => (
                <Reveal key={m.nom} delay={(i % 4) * 100}>
                  <FlipCard
                    titre={m.nom}
                    initiales={initiales(m.nom)}
                    versoTitre={m.poste}
                    resume={m.mission || groupe.intro}
                  />
                </Reveal>
              ))}
            </div>
          </section>
        ))}

        <h2>Notre implantation</h2>
        <ul className="liste">
          {bureaux.map((b) => (
            <li key={b.ville} className="element">
              <h3>{b.ville}</h3>
              <p className="meta">
                {b.pays}, {b.role}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}