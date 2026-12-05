import Image from 'next/image'
import Link from 'next/link'
const Bouton = ({ l, h, i }) => <Link href={h} className={i ? 'bouton-contour' : 'bouton'}>{l}</Link>
export default function FxHero({ tag, titre, texte, cta, accueil }) {
  return (
    <section className={`fx-hero ${accueil ? '' : 'fx-int'}`}>
      <div className="conteneur">
        <div>
          <span className="fx-tag" data-r>{tag}</span>
          <h1 className="fx-h1" data-r style={{ '--d': '.1s' }}>{titre}</h1>
          <p className="fx-lead" data-r style={{ '--d': '.2s' }}>{texte}</p>
          {cta ? <div className="fx-cta" data-r style={{ '--d': '.3s' }}>{cta.map(([l, h], i) => <Bouton key={h} l={l} h={h} i={i} />)}</div> : null}
        </div>
        {accueil ? <div className="fx-orb" aria-hidden="true"><div /><div /><div /><Image src="/logo-emblem.png" alt="" width={300} height={216} priority /></div> : null}
      </div>
      {accueil ? <span className="fx-scroll">Défiler ↓</span> : null}
    </section>
  )
}
export function Cartes({ items, numero = true }) {
  return (
    <div className="fx-grid">
      {items.map((it, i) => (
        <article key={it[0]} className="fx-card" data-r style={{ '--d': `${(i % 4) * 0.08}s` }}>
          {numero ? <i>{String(i + 1).padStart(2, '0')}</i> : null}
          <h3>{it[0]}</h3><p>{it[1]}</p>
        </article>
      ))}
    </div>
  )
}
export function Marquee({ mots }) {
  const l = [...mots, ...mots]
  return <div className="fx-marquee" aria-hidden="true"><div>{l.map((m, i) => <span key={i}>{m} ✦</span>)}</div></div>
}
export function Stats({ items }) {
  return (
    <div className="conteneur"><div className="fx-stats" data-r>
      {items.map(([v, l, s]) => <div key={l}><b data-count={v} data-suf={s || ''}>0</b><span>{l}</span></div>)}
    </div></div>
  )
}
export function Titre({ k, children }) {
  return <><span className="fx-kicker" data-r>{k}</span><h2 data-r>{children}</h2></>
}
