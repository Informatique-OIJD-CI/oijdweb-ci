import AdminForm from '@/components/AdminForm/AdminForm'
import PageHeader from '@/components/PageHeader/PageHeader'

export const metadata = { title: 'Administration', robots: { index: false, follow: false } }

export default function Admin() {
  return (
    <>
      <PageHeader titre="Administration" intro="Ajoutez une actualité, puis publiez-la avec le texte généré." />
      <div className="section conteneur">
        <AdminForm />
      </div>
    </>
  )
}