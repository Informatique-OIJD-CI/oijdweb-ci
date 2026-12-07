'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { FiArrowRight, FiCheck, FiLock } from 'react-icons/fi'
import { formulaires } from '@/data/formulaires'
import { site } from '@/data/site'
import styles from './Formulaire.module.css'

// Formulaire institutionnel envoyé par e-mail à l'OIJD-CIV (oijdciv@gmail.com).
// Props : type (clé de data/formulaires.js), actualite (id facultatif), onEtat (facultatif).
// Les champs se règlent dans data/formulaires.js.
export default function Formulaire({ type, actualite, onEtat, split }) {
  const config = formulaires[type]
  const vide = Object.fromEntries(config.champs.map((c) => [c.nom, '']))
  const [valeurs, setValeurs] = useState(vide)
  const [etat, setEtat] = useState('repos') // repos, envoi, ok ou erreur
  const [message, setMessage] = useState('')
  const [erreurs, setErreurs] = useState({})
  const coque = useRef(null)

  useEffect(() => { onEtat?.(etat) }, [etat, onEtat])

  const changer = (e) => setValeurs({ ...valeurs, [e.target.name]: e.target.value })

  // Légère inclinaison 3D, coupée dès que l'on écrit dans un champ.
  const incliner = (e) => {
    const n = coque.current
    if (!n || n.matches(':focus-within') || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = n.getBoundingClientRect()
    n.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 5}deg`)
    n.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 4}deg`)
  }
  const redresser = () => { coque.current?.style.setProperty('--rx', '0deg'); coque.current?.style.setProperty('--ry', '0deg') }

  async function envoyer(e) {
    e.preventDefault()
    const piege = new FormData(e.currentTarget).get('siteweb') || ''
    setEtat('envoi'); setErreurs({}); setMessage('')
    try {
      const reponse = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, actualite, ...valeurs, siteweb: piege }),
      })
      const resultat = await reponse.json().catch(() => ({}))
      if (reponse.ok) { setValeurs(vide); setEtat('ok') }
      else { setErreurs(resultat.erreurs || {}); setMessage(resultat.message || 'L’envoi a échoué. Réessayez plus tard.'); setEtat('erreur') }
    } catch {
      setMessage('Connexion impossible. Vérifiez votre connexion internet et réessayez.')
      setEtat('erreur')
    }
  }

  const entete = (
    <div className={styles.entete}>
      <Image src="/logo-emblem.png" alt="" width={44} height={32} />
      <div><strong>OIJD · Section Côte d’Ivoire</strong><span>{config.objet}</span></div>
      <em>Officiel</em>
    </div>
  )

  if (etat === 'ok') {
    return (
      <div className={styles.coque}>
        {entete}
        <div className={styles.succes} role="status">
          <span className={styles.coche}><FiCheck /></span>
          <p>{config.succes}</p>
          <button type="button" className="bouton-contour" onClick={() => setEtat('repos')}>{actualite ? 'Envoyer une autre réponse' : 'Envoyer un autre message'}</button>
        </div>
      </div>
    )
  }

  return (
    <div className={`${styles.coque} ${split ? styles.split : ''}`} ref={coque} onPointerMove={incliner} onPointerLeave={redresser}>
      {split ? (
        <aside className={styles.lateral}>
          <Image src="/logo-emblem.png" alt="" width={72} height={52} />
          <h3>{config.objet}</h3>
          <p>{config.intro || 'Notre équipe lit chaque message et vous répond par e-mail dans les meilleurs délais.'}</p>
          <ul>
            <li><span>E-mail</span><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><span>Téléphone</span><a href={`tel:${site.telephone.replace(/\s/g, '')}`}>{site.telephone}</a></li>
            <li><span>Siège</span>{site.adresse}</li>
          </ul>
          <i className={styles.orbe} aria-hidden="true" />
        </aside>
      ) : null}
      {entete}
      <form onSubmit={envoyer} className={styles.formulaire}>
        {config.champs.map((c) => {
          const id = `${type}-${c.nom}`
          const erreur = erreurs[c.nom]
          const commun = { id, name: c.nom, value: valeurs[c.nom], onChange: changer, required: c.requis, 'aria-invalid': erreur ? 'true' : undefined, 'aria-describedby': erreur ? `${id}-erreur` : undefined }
          return (
            <div key={c.nom} className={`${styles.champ} ${c.type === 'textarea' ? styles.large : ''} ${c.type === 'select' ? styles.sel : ''}`}>
              {c.type === 'textarea' ? <textarea {...commun} rows={5} maxLength={c.max} placeholder=" " />
                : c.type === 'select' ? (<select {...commun}><option value="" hidden /> {c.options.map((o) => <option key={o} value={o}>{o}</option>)}</select>)
                : <input {...commun} type={c.type} maxLength={c.max} autoComplete={c.auto} placeholder=" " />}
              <label htmlFor={id}>{c.label}{c.requis ? <span aria-hidden="true"> *</span> : null}</label>
              <i className={styles.trait} aria-hidden="true" />
              {erreur ? <p id={`${id}-erreur`} className={styles.erreur}>{erreur}</p> : null}
            </div>
          )
        })}

        {/* Champ piège pour les robots : invisible, ne pas remplir */}
        <div className={styles.piege} aria-hidden="true"><label>Ne pas remplir<input name="siteweb" tabIndex={-1} autoComplete="off" /></label></div>

        {message ? <p className={styles.erreurGenerale} role="alert">{message}</p> : null}

        <div className={`${styles.pied} ${styles.large}`}>
          <p className={styles.note}><FiLock aria-hidden="true" /> Votre demande est transmise directement au bureau de l’OIJD-CIV.</p>
          <button type="submit" className={styles.envoi} disabled={etat === 'envoi'}>
            <span>{etat === 'envoi' ? 'Envoi en cours…' : config.bouton}</span><FiArrowRight aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  )
}
