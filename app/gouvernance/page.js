import FxHero, { Titre } from '@/components/FxHero/FxHero'
import Carte3D from '@/components/Carte3D/Carte3D'
import Carrousel3D from '@/components/Carrousel3D/Carrousel3D'
import { Portrait, photoBureau } from '@/components/Immersif/Immersif'
import { directions, organes, presidence, secretariat, vps } from '@/data/gouvernance'
export const metadata = { title: 'Gouvernance' }

const Noeud = ({ m, p1 }) => (
  <div className={`org-nd ${p1 ? 'p1' : ''}`}><Portrait slug={m.slug} nom={m.nom} /><b>{m.nom}</b><small>{m.badge}</small></div>
)

const equipe = [...vps, ...secretariat, ...directions].map((m) => ({ nom: m.nom, badge: m.badge, role: m.role || '', texte: m.texte, src: photoBureau(m.slug) }))

export default function Page() {
  return (<>
    <FxHero tag="Gouvernance & équipe dirigeante" titre="Une équipe, une vision." texte="Une Présidence internationale, une Section nationale structurée et des femmes et des hommes engagés au service de la jeunesse diplomatique." />

    <section className="fx-sec" id="presidence" style={{ paddingTop: 0 }}><div className="conteneur">
      {presidence.map((m) => (
        <article key={m.slug} className="pres" data-r>
          <Carte3D src={`/images/bureau/${m.slug}.webp`} nom={m.nom} badge={m.badge} role={m.role} stats={m.slug.startsWith('abdoul') ? [['7', 'Pays fondateurs'], ['2026-27', 'Vision PED'], ['Intl.', 'Présidence']] : [['2025', 'Création'], ['4', 'Ambassades'], ['8', 'Départements']]} />
          <div><span className="badge-o">{m.badge}</span><h2>{m.nom}</h2><p><strong>{m.role}</strong></p><p>{m.texte}</p>{m.devise ? <p className="devise">{m.devise}</p> : null}</div>
        </article>))}
    </div></section>

    <section className="fx-sec fx-vert" id="bureau"><div className="conteneur" style={{ paddingBlock: 'clamp(2.5rem,6vw,4.5rem)' }}>
      <Titre k="Bureau exécutif national">Les visages de <em>l’équipe</em></Titre>
      <p className="fx-lead" data-r style={{ marginTop: '1rem' }}>Vice-Présidents, Secrétariat, Commissariat et directions : faites défiler pour découvrir chaque responsable.</p>
      <Carrousel3D items={equipe} />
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
