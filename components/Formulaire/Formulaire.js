'use client'

import { useEffect, useState } from 'react'
import { formulaires } from '@/data/formulaires'
import styles from './Formulaire.module.css'

// Formulaire envoyé par e-mail à l'OIJD.
// Props : type (clé de data/formulaires.js), actualite (id de l'actualité concernée, facultatif),
// onEtat (appelé avec 'repos', 'envoi', 'ok' ou 'erreur' : sert à animer l'enveloppe 3D).
// Les champs se règlent dans data/formulaires.js.
export default function Formulaire({ type, actualite, onEtat }) {
  const config = formulaires[type]
  const vide = Object.fromEntries(config.champs.map((c) => [c.nom, '']))

  const [valeurs, setValeurs] = useState(vide)
  const [etat, setEtat] = useState('repos') // repos, envoi, ok ou erreur
  const [message, setMessage] = useState('')
  const [erreurs, setErreurs] = useState({})

  useEffect(() => {
    onEtat?.(etat)
  }, [etat, onEtat])

  function changer(e) {
    setValeurs({ ...valeurs, [e.target.name]: e.target.value })
  }

  async function envoyer(e) {
    e.preventDefault()
    const piege = new FormData(e.currentTarget).get('siteweb') || ''
    setEtat('envoi')
    setErreurs({})
    setMessage('')

    try {
      const reponse = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, actualite, ...valeurs, siteweb: piege }),
      })
      const resultat = await reponse.json().catch(() => ({}))

      if (reponse.ok) {
        setValeurs(vide)
        setEtat('ok')
      } else {
        setErreurs(resultat.erreurs || {})
        setMessage(resultat.message || 'L’envoi a échoué. Réessayez plus tard.')
        setEtat('erreur')
      }
    } catch {
      setMessage('Connexion impossible. Vérifiez votre connexion internet et réessayez.')
      setEtat('erreur')
    }
  }

  if (etat === 'ok') {
    return (
      <div className={styles.succes} role="status">
        <p>{config.succes}</p>
        <button type="button" className="boutonContour" onClick={() => setEtat('repos')}>
          {actualite ? 'Envoyer une autre réponse' : 'Envoyer un autre message'}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={envoyer} className={styles.formulaire} noValidate={false}>
      {config.champs.map((c) => {
        const id = `${type}-${c.nom}`
        const erreur = erreurs[c.nom]
        const commun = {
          id,
          name: c.nom,
          value: valeurs[c.nom],
          onChange: changer,
          required: c.requis,
          'aria-invalid': erreur ? 'true' : undefined,
          'aria-describedby': erreur ? `${id}-erreur` : undefined,
        }

        return (
          <div key={c.nom} className={styles.champ}>
            <label htmlFor={id}>
              {c.label}
              {c.requis ? <span aria-hidden="true"> *</span> : null}
            </label>

            {c.type === 'textarea' ? (
              <textarea {...commun} rows={6} maxLength={c.max} />
            ) : c.type === 'select' ? (
              <select {...commun}>
                <option value="">Choisir…</option>
                {c.options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            ) : (
              <input {...commun} type={c.type} maxLength={c.max} autoComplete={c.auto} />
            )}

            {erreur ? (
              <p id={`${id}-erreur`} className={styles.erreur}>
                {erreur}
              </p>
            ) : null}
          </div>
        )
      })}

      {/* Champ piège pour les robots : invisible, ne pas remplir */}
      <div className={styles.piege} aria-hidden="true">
        <label>
          Ne pas remplir
          <input name="siteweb" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <p className={styles.note}>Les champs marqués d’une * sont obligatoires.</p>

      <div>
        <button type="submit" className="bouton" disabled={etat === 'envoi'}>
          {etat === 'envoi' ? 'Envoi en cours…' : config.bouton}
        </button>
      </div>

      {message ? (
        <p className={styles.erreurGenerale} role="alert">
          {message}
        </p>
      ) : null}
    </form>
  )
}