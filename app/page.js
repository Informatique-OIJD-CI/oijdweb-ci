import Image from 'next/image'
import Link from 'next/link'
import HeroImmersif from '@/components/HeroImmersif/HeroImmersif'
import { Tuile } from '@/components/Immersif/Immersif'
import { Cartes, Marquee, Stats, Titre } from '@/components/FxHero/FxHero'
import { actualites } from '@/data/actualites'
import { departements } from '@/data/departements'
import { imageParDefaut, images } from '@/data/images'
import { membres, bureaux } from '@/data/membres'
import { accroche, axes, partenairesNet, ped, programmes, reseau, stats, tarifs, valeurs } from '@/data/netlify'
import { site } from '@/data/site'
import { typeDe, typesActu } from '@/data/types'
import { formatDate } from '@/lib/format'

const slidesHero = [
  { src: '/images/groupe-jeunes.webp', titre: 'Une jeunesse unie', legende: 'Les membres de l’OIJD-CIV réunis autour d’une même vision.' },
  { src: '/images/simulation-diplomatique.webp', titre: 'Model of United Nations', legende: 'Négocier, débattre et rédiger des résolutions.' },
  { src: '/images/conference-puissance.webp', titre: 'Conférences et débats', legende: 'Des panels sur les grands enjeux internationaux.' },
  { src: '/images/atelier-formation.webp', titre: 'Formations', legende: 'Des ateliers pour acquérir de vraies compétences.' },
  { src: '/images/rencontre-groupe.webp', titre: 'Une communauté engagée', legende: 'Des rencontres qui renforcent le réseau.' },
  { src: '/images/fabrique-diplomatie.webp', titre: 'La Fabrique Diplomatie', legende: 'Apprendre la diplomatie par la pratique.' },
]

const photosDep = ['atelier-formation', 'conference-puissance', 'groupe-jeunes', 'simulation-diplomatique', 'rencontre-groupe', 'fabrique-diplomatie', 'semaine-zlecaf', 'signature-accord']

export default function Accueil() {
  const presidents = membres.filter((m) => m.niveau === 'presidence')
  return (<>
    <HeroImmersif slides={slidesHero} />
    <Marquee mots={reseau} />

    <section className="fx-sec"><div className="conteneur">
      <Titre k="L’OIJD-CIV en chiffres">Une jeune section, <em>une grande ambition</em></Titre>
      <div style={{ marginTop: '3rem' }}><Stats items={stats.map((s) => [s.v, s.l, s.s])} /></div>
    </div></section>

    <section className="fx-sec" style={{ paddingTop: 0 }}><div className="conteneur">
      <Titre k="La Présidence">Une vision, <em>deux échelles</em></Titre>
      <div className="fx-grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))' }}>
        {presidents.map((m, i) => (
          <article key={m.id} className="fx-card" data-r style={{ '--d': `${i * 0.1}s`, padding: 0, overflow: 'hidden' }}>
            <div style={{ position: 'relative', aspectRatio: '4/2.7' }}><Image src={m.photo} alt={m.nom} fill sizes="(min-width:900px) 40vw,100vw" style={{ objectFit: 'cover', objectPosition: 'top' }} /></div>
            <div style={{ padding: '1.6rem' }}><span className="puce">{i ? 'Présidence de la Section CIV' : 'Présidence internationale'}</span><h3 style={{ marginTop: '.8rem' }}>{m.nom}</h3><p style={{ margin: 0 }}>{m.fonction}</p></div>
          </article>))}
      </div>
      <p className="fx-lead" data-r style={{ marginTop: '2.5rem', fontSize: '1.3rem', color: '#06210f', fontWeight: 600 }}>« Passer d’une logique d’activités à une logique d’institution. »</p>
      <div className="fx-cta"><Link href="/gouvernance" className="bouton-contour">Rencontrer l’équipe dirigeante</Link></div>
    </div></section>

    <section className="fx-sec"><div className="conteneur">
      <Titre k="Qui sommes-nous">Une plateforme de <em>formation</em> et d’action</Titre>
      <p className="fx-lead" data-r style={{ marginTop: '1.5rem' }}>Un espace pour que les jeunes contribuent à un monde plus juste et plus pacifique.</p>
      <Cartes items={valeurs} />
    </div></section>

    <section className="fx-sec" style={{ paddingTop: 0 }}><div className="conteneur">
      <Titre k="Nos missions">Quatre axes <em>stratégiques</em></Titre>
      <div className="fx-steps">{axes.map((a, i) => (
        <article key={a[0]} className="fx-step" style={{ '--i': i }}><b>{a[0]}</b><div><h3>{a[1]}</h3><p>{a[2]}</p></div></article>))}</div>
    </div></section>

    <section className="fx-sec"><div className="conteneur">
      <Titre k="Programme phare">Model of <em>United Nations</em></Titre>
      <p className="fx-lead" data-r style={{ marginTop: '1.5rem' }}>Une simulation nationale des travaux de l’ONU, où les étudiants vivent de l’intérieur les mécanismes diplomatiques internationaux.</p>
      <div className="fx-photo" data-r><Image src="/images/simulation-diplomatique.webp" alt="Simulation diplomatique" fill sizes="100vw" /></div>
      <div className="fx-rows" data-r>{programmes.map((p, i) => (
        <Link key={p[0]} href="/programmes" className="fx-row"><span>{String(i + 1).padStart(2, '0')}</span><div><h3>{p[0]}</h3></div><span aria-hidden="true">→</span></Link>))}</div>
    </div></section>

    <section className="fx-sec" style={{ paddingTop: 0 }}><div className="conteneur">
      <div className="fx-band" data-r>
        <span className="fx-kicker">Programme Émergence Diplomatique · 2026-2027</span>
        <h2>D’une logique d’activités à une logique <em>d’institution</em></h2>
        <p className="fx-lead">{ped.intro}</p>
        <div style={{ margin: '2.5rem 0' }}><Stats items={ped.stats} /></div>
        <Link href="/ped" className="bouton">Explorer le PED →</Link>
      </div>
    </div></section>

    <section className="fx-sec"><div className="conteneur">
      <Titre k="Notre réseau">Un réseau international, <em>un ancrage national</em></Titre>
      <p className="fx-lead" data-r style={{ marginTop: '1.5rem' }}>Née de sept pays fondateurs, la Section s’appuie sur des ambassades régionales pour rester proche des jeunes.</p>
      <div data-r style={{ marginTop: '2rem' }}>{reseau.map((r) => <span key={r} className="fx-chip">{r}</span>)}</div>
      <div className="fx-grid">{bureaux.map((b, i) => (
        <div key={b.ville} className="fx-card" data-r style={{ '--d': `${i * 0.07}s` }}><span className="puce">{i ? 'Ambassade régionale' : 'Siège'}</span><h3>{b.ville}</h3><p>{i ? b.pays : b.role}</p></div>))}</div>
    </div></section>

    <section className="fx-sec fx-vert" style={{ margin: '0 .8rem' }}><div className="conteneur" style={{ paddingBlock: 'clamp(2.5rem,6vw,4.5rem)' }}>
      <Titre k="Notre structure">Des <em>départements</em> au service des membres</Titre>
      <div className="rail">{departements.map((d, i) => (
        <Tuile key={d.id} src={`/images/${photosDep[i % photosDep.length]}.webp`} badge={String(i + 1).padStart(2, '0')} titre={d.nom} texte={d.resume} href="/departements" />))}</div>
      <div className="fx-cta"><Link href="/departements" className="bouton">Voir les départements →</Link></div>
    </div></section>

    <section className="fx-sec" style={{ paddingTop: 0 }}><div className="conteneur">
      <Titre k="À la une">Dernières <em>actualités</em></Titre>
      <div className="tuiles">{actualites.slice(0, 3).map((a) => {
        const ph = images[a.image] || imageParDefaut
        return <Tuile key={a.id} href={`/actualites/${a.id}`} src={ph.src} alt={ph.alt} badge={typesActu[typeDe(a)].label} titre={a.titre} texte={formatDate(a.date)} visible />
      })}</div>
      <div className="fx-cta"><Link href="/actualites" className="bouton-contour">Toutes les actualités</Link></div>
    </div></section>

    <section className="fx-sec" style={{ paddingTop: 0 }}>
      <div className="conteneur"><Titre k="Ils nous font confiance">Associations, réseaux étudiants et <em>institutions</em></Titre></div>
      <div style={{ marginTop: '3rem' }}><Marquee mots={partenairesNet} /></div>
    </section>

    <section className="fx-sec" style={{ paddingTop: 0 }}><div className="conteneur"><div className="fx-band" data-r>
      <span className="fx-kicker">Adhésion</span>
      <h2>Rejoignez la jeunesse <em>diplomatique</em></h2>
      <p className="fx-lead">Étudiants, jeunes professionnels, passionnés de relations internationales : formations, simulations et réseau vous attendent.</p>
      <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap', margin: '2rem 0' }}>{tarifs.map(([p, u, l]) => <div key={l}><div className="fx-price">{p}<small>{u}</small></div><p>{l}</p></div>)}</div>
      <div className="fx-cta"><Link href="/adhesion#formulaire" className="bouton">Demander l’adhésion</Link><Link href="/contact" className="bouton-contour">Proposer un partenariat</Link></div>
      <p style={{ marginTop: '2rem' }}>{site.email} · {site.telephone}</p>
    </div></div></section>
  </>)
}
