import AdminForm from '@/components/AdminForm/AdminForm'
export const metadata = { title: 'Administration', robots: { index: false, follow: false } }
export default function Admin() {
  return <section className="fx-sec" style={{ paddingTop: '8rem' }}><div className="conteneur"><h1 style={{ fontSize: '2rem' }}>Administration</h1><div className="papier"><AdminForm /></div></div></section>
}
