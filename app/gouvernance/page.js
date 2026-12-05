import FxHero, { Titre } from '@/components/FxHero/FxHero'
import { Portrait } from '@/components/Immersif/Immersif'
import { directions, organes, presidence, secretariat, vps } from '@/data/gouvernance'
export const metadata = { title: 'Gouvernance' }

const Noeud = ({ m, p1 }) => (
  <div className={`org-nd ${p1 ? 'p1' : ''}`}><Portrait slug={m.slug} nom={m.nom} /><b>{m.nom}</b><small>{m.badge}</small></div>
)

export default function Page() {
  return (<>
    <FxHero tag="Gouvernance & équipe dirigeante" titre="Une équipe, une vision." texte="Une Présidence internationale, une Section nationale structurée et des femmes et des hommes engagés au service de la jeunesse diplomatique." />

    <section className="fx-sec" id="presidence" style={{ paddingTop: 0 }}><div className="conteneur">
      {presidence.map((m) => (
        <article key={m.slug} className="pres" data-r>
          <Portrait slug={m.slug} nom={m.nom} />
          <div><span className="badge-o">{m.badge}</span><h2>{m.nom}</h2><p><strong>{m.role}</strong></p><p>{m.texte}</p>{m.devise ? <p className="devise">{m.devise}</p> : null}</div>
        </article>))}
    </div></section>

    <section className="fx-sec fx-vert" id="bureau"><div className="conteneur" style={{ paddingBlock: 'clamp(2.5rem,6vw,4.5rem)' }}>
      <Titre k="Bureau exécutif national">Les trois <em>Vice-Présidents</em></Titre>
      <p className="fx-lead" data-r style={{ marginTop: '1rem' }}>Chacun porte un domaine de l’organisation et assure, dans l’ordre, la continuité de la Présidence.</p>
      <div className="membres">{vps.map((m, i) => (
        <article key={m.slug} className="membre" data-r style={{ '--d': `${i * 0.1}s`, color: '#06210f' }}>
          <Portrait slug={m.slug} nom={m.nom} /><span className="badge-o">{m.badge}</span><h3>{m.nom}</h3><p><strong>{m.role}</strong></p><p>{m.texte}</p>
        </article>))}</div>
    </div></section>

    <section className="fx-sec"><div className="conteneur">
      <Titre k="Secrétariat & contrôle">Coordonner et <em>contrôler</em></Titre>
      <div className="membres" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))' }}>{secretariat.map((m, i) => (
        <article key={m.slug} className="membre" data-r style={{ '--d': `${i * 0.1}s` }}>
          <Portrait slug={m.slug} nom={m.nom} className="" /><span className="badge-o">{m.badge}</span><h3>{m.nom}</h3><p><strong>{m.role}</strong></p><p>{m.texte}</p>
        </article>))}</div>
    </div></section>

    <section className="fx-sec" id="directions" style={{ paddingTop: 0 }}><div className="conteneur">
      <Titre k="Départements fonctionnels">Les <em>directions</em></Titre>
      <div className="membres" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(210px,1fr))' }}>{directions.map((m, i) => (
        <article key={m.slug} className="membre petit" data-r style={{ '--d': `${(i % 4) * 0.08}s` }}>
          <Portrait slug={m.slug} nom={m.nom} /><span className="badge-o">{m.badge}</span><h3>{m.nom}</h3><p>{m.texte}</p>
        </article>))}</div>
    </div></section>

    <section className="fx-sec" id="organigramme" style={{ paddingTop: 0 }}><div className="conteneur">
      <Titre k="Organigramme">La chaîne de <em>décision</em></Titre>
      <div className="org" data-r>
        <div className="org-niv"><Noeud m={presidence[0]} p1 /></div>
        <div className="org-niv"><Noeud m={presidence[1]} p1 /></div>
        <div className="org-niv multi">{vps.map((m) => <Noeud key={m.slug} m={m} />)}<Noeud m={secretariat[0]} /></div>
        <div className="org-niv multi">{directions.map((m) => <Noeud key={m.slug} m={m} />)}</div>
        <div className="org-niv"><Noeud m={secretariat[1]} /></div>
      </div>
      <p className="meta" data-r style={{ marginTop: '1rem' }}><strong>Succession présidentielle :</strong> 1er, puis 2e, puis 3e Vice-Président. <strong>Commissariat aux comptes :</strong> organe de contrôle indépendant, hors hiérarchie exécutive.</p>
    </div></section>

    <section className="fx-sec" style={{ paddingTop: 0 }}><div className="conteneur">
      <Titre k="Organisation et fonctionnement">Une gouvernance <em>rigoureuse</em></Titre>
      <div className="fx-grid">{organes.map((o, i) => (
        <article key={o[0]} className="fx-card" data-r style={{ '--d': `${i * 0.08}s` }}><i>{String(i + 1).padStart(2, '0')}</i><h3>{o[0]}</h3><p>{o[1]}</p></article>))}</div>
    </div></section>
  </>)
}
