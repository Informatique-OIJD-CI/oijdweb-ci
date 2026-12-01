import FlipCard from '@/components/FlipCard/FlipCard'
import PageHeader from '@/components/PageHeader/PageHeader'
import Reveal from '@/components/Reveal/Reveal'
import { departements } from '@/data/departements'

export const metadata = { title: 'Départements' }

export default function Departements() {
  return (
    <>
      <PageHeader titre="Nos départements" intro="Cliquez ou touchez une carte pour la retourner." />
      <div className="conteneur grille">
        {departements.map((d, i) => (
          <Reveal key={d.id} delay={(i % 3) * 110}>
            <FlipCard titre={d.nom} icone={d.icone} resume={d.resume} details={d.missions} />
          </Reveal>
        ))}
      </div>
    </>
  )
}