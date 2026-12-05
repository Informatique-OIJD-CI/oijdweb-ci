import Link from 'next/link'
import { FiLock } from 'react-icons/fi'
import { site } from '@/data/site'

export default function Footer() {
  const liens = [['Organisation', '/organisation'], ['Programmes', '/programmes'], ['PED 2026-2027', '/ped'], ['Actualités', '/actualites'], ['Appels', '/appels-doffres'], ['Contact', '/contact']]
  return (
    <footer className="pied">
      <div className="conteneur">
        <span className="pied-kick">Penser globalement. Agir localement.</span>
        <h2 className="pied-titre">Prêt à <em>agir</em> avec nous ?</h2>
        <div className="fx-cta" style={{ marginTop: 0 }}>
          <Link href="/adhesion" className="bouton">Adhérer à l’OIJD-CIV →</Link>
          <Link href="/contact" className="btn-noir">Nous écrire</Link>
        </div>
        <div className="pied-ligne">
          <nav aria-label="Pied de page">{liens.map(([l, h]) => <Link key={h} href={h}>{l}</Link>)}</nav>
          <address>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={`tel:${site.telephone.replace(/\s/g, '')}`}>{site.telephone}</a>
            <span>Cocody Riviera Faya, Abidjan</span>
          </address>
        </div>
      </div>
      <div className="pied-mot" aria-hidden="true">OIJD</div>
      <div className="pied-bas"><div className="conteneur" style={{ display: 'flex', flexWrap: 'wrap', gap: '.6rem 1.5rem', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>© 2026 OIJD-CIV · Association apolitique, non confessionnelle et à but non lucratif</span>
        <a href="/admin" rel="nofollow"><FiLock aria-hidden="true" /> Espace admin</a>
      </div></div>
    </footer>
  )
}
