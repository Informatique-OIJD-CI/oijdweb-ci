import EventList from '@/components/EventList/EventList'
import PageHeader from '@/components/PageHeader/PageHeader'

export const metadata = { title: 'Événements' }

export default function Evenements() {
  return (
    <>
      <PageHeader titre="Événements" intro="Rencontres, conférences et formations de l’OIJD." image="fabrique" position="50% 30%" />
      <div className="section conteneur">
        <EventList />
      </div>
    </>
  )
}