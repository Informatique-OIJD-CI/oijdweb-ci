import Image from 'next/image'
import Link from 'next/link'
import { site } from '@/data/site'
export default function Footer() {
  const col = (t, l) => <div><h4>{t}</h4><ul>{l.map(([a, h]) => <li key={a}><Link href={h}>{a}</Link></li>)}</ul></div>
  return (
    <footer className="pied"><div className="conteneur">
      <div className="pied-grille">
        <div>
          <Image src="/logo-emblem.png" alt="Emblème de l’OIJD" width={90} height={65} />
          <p style={{ marginTop: '1rem' }}>{site.nomComplet}, {site.section}. Siège : {site.adresse}.</p>
          <p style={{ color: '#fff', fontWeight: 700 }}>Penser globalement. Agir localement.</p>
        </div>
        {col('L’Organisation', [['Qui sommes-nous', '/organisation'], ['Gouvernance', '/gouvernance'], ['Départements', '/departements'], ['Événements', '/evenements']])}
        {col('Agir', [['Programmes', '/programmes'], ['PED 2026-2027', '/ped'], ['Appels', '/appels-doffres'], ['Bénévolat', '/benevolat'], ['Adhérer', '/adhesion']])}
        <div><h4>Contact</h4><ul>
          <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
          <li><a href={`tel:${site.telephone.replace(/\s/g, '')}`}>{site.telephone}</a></li>
          <li>Cocody Riviera Faya, Abidjan</li>
          <li><Link href="/contact">Écrire à l’équipe</Link></li></ul></div>
      </div>
      <p className="pied-bas">© 2026 OIJD-CIV · Association apolitique, non confessionnelle et à but non lucratif · Régie par l’Ordonnance N°2024-368 du 12 juin 2024</p>
    </div></footer>
  )
}
