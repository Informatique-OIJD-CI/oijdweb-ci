import NewsGrid from '@/components/NewsGrid/NewsGrid'
import PageHeader from '@/components/PageHeader/PageHeader'

export const metadata = { title: 'Actualités' }

export default function Actualites() {
  return (
    <>
      <PageHeader titre="Actualités" intro="Les nouvelles de l’organisation." image="conference" />
      <div className="section conteneur">
        <NewsGrid />
      </div>
    </>
  )
}