import FlipCard from '@/components/FlipCard/FlipCard'
import PageHeader from '@/components/PageHeader/PageHeader'
import { departements } from '@/data/departements'

export const metadata = { title: 'Départements' }

export default function Departements() {
  return (
    <>
      <PageHeader
        titre="Nos départements"
        intro="Survolez ou touchez une carte pour la retourner."
        image="atelier"
      />
      <div className="section conteneur grille">
        {departements.map((d) => (
          <FlipCard key={d.id} titre={d.nom} icone={d.icone} resume={d.resume} details={d.missions} />
        ))}
      </div>
    </>
  )
}