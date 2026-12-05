import { Bricolage_Grotesque, Inter } from 'next/font/google'
import Header from '@/components/Header/Header'
import Footer from '@/components/Footer/Footer'
import SmoothScroll from '@/components/SmoothScroll/SmoothScroll'
import { site } from '@/data/site'
import FuturFX from '@/components/FuturFX/FuturFX'
import './globals.css'

const titre = Bricolage_Grotesque({ subsets: ['latin'], variable: '--police-titre', display: 'swap' })
const texte = Inter({ subsets: ['latin'], variable: '--police-texte', display: 'swap' })

export const metadata = {
  title: { default: `${site.nom}, ${site.section}`, template: `%s | ${site.nom}` },
  description: `${site.nomComplet}, ${site.section}. ${site.slogan}`,
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${titre.variable} ${texte.variable}`}>
      <body>
        <SmoothScroll />
        <FuturFX />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}