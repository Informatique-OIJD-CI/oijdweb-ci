import { Bitter, Public_Sans } from 'next/font/google'
import Header from '@/components/Header/Header'
import Footer from '@/components/Footer/Footer'
import SmoothScroll from '@/components/SmoothScroll/SmoothScroll'
import { site } from '@/data/site'
import './globals.css'

const titre = Bitter({ subsets: ['latin'], variable: '--police-titre', display: 'swap' })
const texte = Public_Sans({ subsets: ['latin'], variable: '--police-texte', display: 'swap' })

export const metadata = {
  title: { default: `${site.nom}, ${site.section}`, template: `%s | ${site.nom}` },
  description: `${site.nomComplet}, ${site.section}. ${site.slogan}`,
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${titre.variable} ${texte.variable}`}>
      <body>
        <SmoothScroll />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}