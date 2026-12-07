'use client'
import { useState } from 'react'
import Formulaire from './Formulaire'

// Deux formulaires sur une même carte 3D qui se retourne (modèle « login / inscription » à retournement).
export default function FormulairesFlip() {
  const [v, setV] = useState(0)
  const onglets = ['Écrire à l’OIJD', 'Demander l’adhésion']
  return (
    <div className="flip">
      <div className="flip-onglets" role="tablist" aria-label="Choisir un formulaire">
        {onglets.map((t, i) => <button key={t} type="button" role="tab" aria-selected={v === i} className={v === i ? 'on' : ''} onClick={() => setV(i)}>{t}</button>)}
      </div>
      <div className="flip-scene">
        <div className={`flip-card ${v ? 'retourne' : ''}`}>
          <div className="flip-face" aria-hidden={v !== 0} inert={v !== 0}><Formulaire type="contact" split /></div>
          <div className="flip-face dos" aria-hidden={v !== 1} inert={v !== 1}><Formulaire type="adhesion" split /></div>
        </div>
      </div>
    </div>
  )
}
