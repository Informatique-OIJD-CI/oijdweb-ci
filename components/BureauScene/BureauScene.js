'use client'

import { useId, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import styles from './BureauScene.module.css'

/**
 * Scène 3D hiérarchisée du bureau.
 * - 1 onglet par niveau hiérarchique (Présidence > Secrétariat > Directions)
 * - carrousel 3D : le membre au centre est net, les voisins reculent et pivotent
 * - navigation : clic, glisser/balayer, flèches du clavier, boutons précédent/suivant
 * - organigramme cliquable en dessous
 */
export default function BureauScene({ membres, niveaux }) {
  const uid = useId()
  const sceneRef = useRef(null)
  const stageRef = useRef(null)
  const drag = useRef({ x: null, bouge: false })

  const liste = useMemo(
    () =>
      Object.entries(niveaux)
        .map(([id, titre]) => ({ id, titre, membres: membres.filter((m) => m.niveau === id) }))
        .filter((n) => n.membres.length > 0),
    [membres, niveaux]
  )

  const [niveauId, setNiveauId] = useState(liste[0].id)
  const [index, setIndex] = useState(0)

  const niveauActif = liste.find((n) => n.id === niveauId) ?? liste[0]
  const groupe = niveauActif.membres
  const actif = groupe[index]

  const aller = (i) => setIndex(Math.min(groupe.length - 1, Math.max(0, i)))

  const changerNiveau = (id) => {
    setNiveauId(id)
    setIndex(0)
  }

  const choisir = (membre) => {
    const n = liste.find((x) => x.id === membre.niveau)
    setNiveauId(n.id)
    setIndex(n.membres.findIndex((m) => m.id === membre.id))
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    sceneRef.current?.scrollIntoView({ behavior: reduit ? 'auto' : 'smooth', block: 'start' })
  }

  /* ---- Clavier ---- */
  const surClavier = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); aller(index + 1) }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); aller(index - 1) }
    else if (e.key === 'Home') { e.preventDefault(); aller(0) }
    else if (e.key === 'End') { e.preventDefault(); aller(groupe.length - 1) }
  }

  const surClavierOnglets = (e) => {
    const i = liste.findIndex((n) => n.id === niveauId)
    let cible = null
    if (e.key === 'ArrowRight') cible = liste[(i + 1) % liste.length]
    if (e.key === 'ArrowLeft') cible = liste[(i - 1 + liste.length) % liste.length]
    if (cible) {
      e.preventDefault()
      changerNiveau(cible.id)
      document.getElementById(`${uid}-tab-${cible.id}`)?.focus()
    }
  }

  /* ---- Glisser / balayer ---- */
  const debutGeste = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    drag.current = { x: e.clientX, bouge: false }
  }
  const finGeste = (e) => {
    const { x } = drag.current
    if (x === null) return
    const dx = e.clientX - x
    if (Math.abs(dx) > 45) {
      drag.current.bouge = true
      aller(index + (dx < 0 ? 1 : -1))
    }
    drag.current.x = null
  }

  /* ---- Inclinaison 3D à la souris (sans re-render) ---- */
  const surMouvement = (e) => {
    if (e.pointerType !== 'mouse' || !stageRef.current) return
    const r = stageRef.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    stageRef.current.style.setProperty('--ry', `${(px * 14).toFixed(2)}deg`)
    stageRef.current.style.setProperty('--rx', `${(-py * 10).toFixed(2)}deg`)
  }
  const finSurvol = () => {
    stageRef.current?.style.setProperty('--ry', '0deg')
    stageRef.current?.style.setProperty('--rx', '0deg')
  }

  const surCarte = (i) => {
    if (drag.current.bouge) {
      drag.current.bouge = false
      return
    }
    aller(i)
  }

  const num = (n) => String(n).padStart(2, '0')

  return (
    <section ref={sceneRef} className={styles.scene} aria-label="Organisation du bureau">
      <div className={styles.cadre}>
        {/* Hiérarchie : un onglet par niveau */}
        <div className={styles.niveaux} role="tablist" aria-label="Niveaux hiérarchiques" onKeyDown={surClavierOnglets}>
          {liste.map((n, k) => (
            <button
              key={n.id}
              id={`${uid}-tab-${n.id}`}
              role="tab"
              type="button"
              aria-selected={n.id === niveauId}
              aria-controls={`${uid}-panel`}
              tabIndex={n.id === niveauId ? 0 : -1}
              className={styles.onglet}
              onClick={() => changerNiveau(n.id)}
            >
              <span className={styles.rang}>{num(k + 1)}</span>
              <span className={styles.ongletTitre}>{n.titre}</span>
              <span className={styles.compte}>{n.membres.length}</span>
            </button>
          ))}
        </div>

        <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${niveauId}`} className={styles.grille}>
          {/* Scène 3D */}
          <div
            ref={stageRef}
            className={styles.stage}
            tabIndex={0}
            role="group"
            aria-roledescription="carrousel"
            aria-label={`${niveauActif.titre} : utilisez les flèches gauche et droite pour changer de membre`}
            onKeyDown={surClavier}
            onPointerDown={debutGeste}
            onPointerUp={finGeste}
            onPointerCancel={() => (drag.current.x = null)}
            onPointerMove={surMouvement}
            onPointerLeave={finSurvol}
          >
            <span className={styles.sol} aria-hidden="true" />
            <ul className={styles.piste}>
              {groupe.map((m, i) => {
                const d = i - index
                const ad = Math.abs(d)
                return (
                  <li
                    key={m.id}
                    className={styles.slot}
                    style={{ '--d': d, '--ad': ad }}
                    data-actif={d === 0}
                    data-hors={ad > 2}
                  >
                    <button
                      type="button"
                      className={styles.carte}
                      tabIndex={-1}
                      aria-label={`${m.nom}, ${m.fonction}`}
                      aria-current={d === 0 ? 'true' : undefined}
                      onClick={() => surCarte(i)}
                    >
                      <span className={styles.tilt}>
                        <Image
                          src={m.photo}
                          alt=""
                          fill
                          sizes="(max-width: 860px) 62vw, 270px"
                          className={styles.photo}
                          draggable={false}
                          priority={ad <= 1}
                        />
                        <span className={styles.etiquette}>{m.nom}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Détail du membre */}
          <div className={styles.detail}>
            <p className={styles.niveauTag}>{niveauActif.titre}</p>
            <div key={actif.id} className={styles.fiche} aria-live="polite">
              <h3 className={styles.nom}>{actif.nom}</h3>
              <p className={styles.fonction}>{actif.fonction}</p>
            </div>
            <div className={styles.nav}>
              <button
                type="button"
                className={styles.fleche}
                onClick={() => aller(index - 1)}
                disabled={index === 0}
                aria-label="Membre précédent"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <span className={styles.position} aria-hidden="true">
                {num(index + 1)} <span>/ {num(groupe.length)}</span>
              </span>
              <button
                type="button"
                className={styles.fleche}
                onClick={() => aller(index + 1)}
                disabled={index === groupe.length - 1}
                aria-label="Membre suivant"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Organigramme */}
      <div className={styles.organigramme}>
        <h3 className={styles.orgTitre}>Organigramme</h3>
        {liste.map((n) => (
          <div key={n.id} className={styles.etage}>
            <p className={styles.etageTitre}>{n.titre}</p>
            <ul className={styles.mini}>
              {n.membres.map((m) => (
                <li key={m.id}>
                  <button
                    type="button"
                    className={styles.miniBtn}
                    data-actif={m.id === actif.id}
                    onClick={() => choisir(m)}
                    aria-label={`Afficher ${m.nom}, ${m.fonction}`}
                  >
                    <span className={styles.miniPhoto}>
                      <Image src={m.photo} alt="" fill sizes="72px" className={styles.photo} />
                    </span>
                    <span className={styles.miniNom}>{m.nom}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}