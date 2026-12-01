import { Bitter, Public_Sans } from 'next/font/google'
import Header from '@/components/Header/Header'
import TopBar from '@/components/TopBar/TopBar'
import Footer from '@/components/Footer/Footer'
import { site } from '@/data/site'
import './globals.css'

const titre = Bitter({ subsets: ['latin'], variable: '--police-titre', display: 'swap' })
const texte = Public_Sans({ subsets: ['latin'], variable: '--police-texte', display: 'swap' })

export const metadata = {
  title: { default: `${site.nom}, ${site.nomComplet} (${site.sectionCourte})`, template: `%s | ${site.nom}` },
  description: site.slogan,
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr" data-scroll-behavior="smooth" className={`${titre.variable} ${texte.variable}`}>
      <body>
        <a href="#contenu" className="lienEvitement">
          Aller au contenu
        </a>
        <TopBar />
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
      </body>
    </html>
  )
}