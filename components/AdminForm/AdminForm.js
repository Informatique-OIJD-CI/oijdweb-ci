'use client'

import { useEffect, useState } from 'react'
import { images } from '@/data/images'
import { ordreTypes, typesActu } from '@/data/types'
import { ecrireBrouillons, lireBrouillons } from '@/lib/storage'
import styles from './AdminForm.module.css'

const VIDE = { titre: '', type: 'institutionnel', date: '', limite: '', image: 'groupe', resume: '' }

export default function AdminForm() {
  const [champs, setChamps] = useState(VIDE)
  const [brouillons, setBrouillons] = useState([])
  const [message, setMessage] = useState('')

  useEffect(() => {
    setBrouillons(lireBrouillons())
  }, [])

  function changer(e) {
    setChamps({ ...champs, [e.target.name]: e.target.value })
  }

  function ajouter(e) {
    e.preventDefault()
    const nouvelle = {
      id: `n-${Date.now()}`,
      titre: champs.titre.trim(),
      type: champs.type,
      categorie: typesActu[champs.type].label,
      date: champs.date,
      ...(champs.limite ? { limite: champs.limite } : {}),
      image: champs.image,
      resume: champs.resume.trim(),
      contenu: [champs.resume.trim()],
    }
    const liste = [nouvelle, ...brouillons]
    ecrireBrouillons(liste)
    setBrouillons(liste)
    setChamps(VIDE)
    setMessage('Actualité ajoutée.')
  }

  function supprimer(id) {
    const liste = brouillons.filter((b) => b.id !== id)
    ecrireBrouillons(liste)
    setBrouillons(liste)
    setMessage('Actualité supprimée.')
  }

  // Texte à coller dans data/actualites.js pour la rendre publique.
  const code = brouillons.map((b) => `  ${JSON.stringify(b, null, 2).replace(/\n/g, '\n  ')},`).join('\n')

  return (
    <div className={styles.page}>
      <form onSubmit={ajouter} className={styles.formulaire}>
        <label>
          Titre
          <input name="titre" value={champs.titre} onChange={changer} maxLength={120} required />
        </label>
        <label>
          Type (choisit le formulaire)
          <select name="type" value={champs.type} onChange={changer}>
            {ordreTypes.map((t) => (
              <option key={t} value={t}>
                {typesActu[t].label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Date
          <input name="date" type="date" value={champs.date} onChange={changer} required />
        </label>
        <label>
          Date limite (facultatif : le formulaire se ferme après)
          <input name="limite" type="date" value={champs.limite} onChange={changer} />
        </label>
        <label>
          Photo
          <select name="image" value={champs.image} onChange={changer}>
            {Object.keys(images).map((cle) => (
              <option key={cle} value={cle}>
                {images[cle].alt}
              </option>
            ))}
          </select>
        </label>
        <label>
          Texte
          <textarea name="resume" value={champs.resume} onChange={changer} maxLength={600} rows={4} required />
        </label>
        <button type="submit" className="bouton">
          Ajouter l’actualité
        </button>
        {message ? <p role="status">{message}</p> : null}
      </form>

      <section>
        <h2>Actualités ajoutées</h2>
        {brouillons.length === 0 ? <p>Aucune actualité ajoutée pour le moment.</p> : null}
        <ul className="liste">
          {brouillons.map((b) => (
            <li key={b.id} className={styles.element}>
              <h3>{b.titre}</h3>
              <p>{b.resume}</p>
              <button type="button" className={styles.supprimer} onClick={() => supprimer(b.id)}>
                Supprimer
              </button>
            </li>
          ))}
        </ul>

        {brouillons.length > 0 && (
          <>
            <h2>Publier pour tous les visiteurs</h2>
            <p>
              Copiez ce texte et collez-le en haut de la liste dans <code>data/actualites.js</code>, puis
              publiez le site.
            </p>
            <pre className={styles.code}>{code}</pre>
          </>
        )}
      </section>
    </div>
  )
}