'use client'

import { useEffect, useRef } from 'react'
import { siege, villes } from '@/data/reseau'
import styles from './Globe.module.css'

const RAD = Math.PI / 180
const INCLINAISON = 0.38 // inclinaison du globe (radians)
const VITESSE_BASE = 0.00018 // vitesse de rotation automatique

// Position d'un point du globe (latitude, longitude) sous forme de vecteur 3D.
function vecteur(lat, lon) {
  const a = lat * RAD
  const o = lon * RAD
  return [Math.cos(a) * Math.sin(o), Math.sin(a), Math.cos(a) * Math.cos(o)]
}

// Fait tourner un vecteur autour de l'axe nord-sud, puis l'incline vers nous.
function tourner([x, y, z], r) {
  const x1 = x * Math.cos(r) + z * Math.sin(r)
  const z1 = -x * Math.sin(r) + z * Math.cos(r)
  const y2 = y * Math.cos(INCLINAISON) - z1 * Math.sin(INCLINAISON)
  const z2 = y * Math.sin(INCLINAISON) + z1 * Math.cos(INCLINAISON)
  return [x1, y2, z2]
}

// Point sur un arc de grand cercle entre a et b (t va de 0 à 1), soulevé au milieu.
function pointArc(a, b, omega, t) {
  const s = Math.sin(omega)
  const k1 = Math.sin((1 - t) * omega) / s
  const k2 = Math.sin(t * omega) / s
  const lift = 1 + (0.12 + omega * 0.12) * Math.sin(Math.PI * t)
  return [
    (k1 * a[0] + k2 * b[0]) * lift,
    (k1 * a[1] + k2 * b[1]) * lift,
    (k1 * a[2] + k2 * b[2]) * lift,
  ]
}

// Tout ce qui ne bouge pas est calculé une seule fois ici.
const PARALLELES = [-60, -30, 0, 30, 60].map((lat) =>
  Array.from({ length: 61 }, (_, i) => vecteur(lat, i * 6))
)
const MERIDIENS = Array.from({ length: 12 }, (_, k) =>
  Array.from({ length: 31 }, (_, i) => vecteur(-90 + i * 6, k * 30))
)
const VECTEUR_SIEGE = vecteur(siege.lat, siege.lon)
const VECTEURS_VILLES = villes.map((v) => vecteur(v.lat, v.lon))
const ARCS = VECTEURS_VILLES.map((b) => {
  const a = VECTEUR_SIEGE
  const produit = a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
  const omega = Math.acos(Math.min(1, produit))
  const points = Array.from({ length: 41 }, (_, i) => pointArc(a, b, omega, i / 40))
  return { a, b, omega, points }
})

function dessiner(ctx, w, h, etat, temps, c) {
  ctx.clearRect(0, 0, w, h)
  const cx = w / 2
  const cy = h / 2
  const R = Math.min(w, h) * 0.4 * etat.zoom

  const projeter = (v) => {
    const [x, y, z] = tourner(v, etat.r + etat.extra)
    return { x: cx + x * R, y: cy - y * R, z }
  }

  // Le disque du globe
  ctx.beginPath()
  ctx.arc(cx, cy, R, 0, Math.PI * 2)
  ctx.fillStyle = c.fond
  ctx.fill()
  ctx.lineWidth = 2
  ctx.strokeStyle = c.vert
  ctx.stroke()

  // Le quadrillage (parallèles et méridiens)
  const devant = new Path2D()
  const derriere = new Path2D()
  const tracerLigne = (base) => {
    const pts = base.map(projeter)
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i - 1]
      const q = pts[i]
      if (p.z > 0 && q.z > 0) {
        devant.moveTo(p.x, p.y)
        devant.lineTo(q.x, q.y)
      } else if (p.z <= 0 && q.z <= 0) {
        derriere.moveTo(p.x, p.y)
        derriere.lineTo(q.x, q.y)
      }
    }
  }
  PARALLELES.forEach(tracerLigne)
  MERIDIENS.forEach(tracerLigne)

  ctx.lineWidth = 1
  ctx.strokeStyle = c.vert
  ctx.globalAlpha = 0.12
  ctx.stroke(derriere)
  ctx.globalAlpha = 0.5
  ctx.stroke(devant)

  // Les arcs qui relient le siège aux autres villes
  const arcs = new Path2D()
  ARCS.forEach((arc) => {
    const pts = arc.points.map(projeter)
    for (let i = 1; i < pts.length; i++) {
      if (pts[i - 1].z > 0 && pts[i].z > 0) {
        arcs.moveTo(pts[i - 1].x, pts[i - 1].y)
        arcs.lineTo(pts[i].x, pts[i].y)
      }
    }
  })
  ctx.globalAlpha = 0.85
  ctx.lineWidth = 1.8
  ctx.strokeStyle = c.orange
  ctx.stroke(arcs)

  // Un point lumineux voyage le long de chaque arc
  ctx.globalAlpha = 1
  ARCS.forEach((arc, i) => {
    const t = (temps * 0.00022 + i * 0.13) % 1
    const p = projeter(pointArc(arc.a, arc.b, arc.omega, t))
    if (p.z > 0) {
      ctx.beginPath()
      ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2)
      ctx.fillStyle = c.orangeFonce
      ctx.fill()
    }
  })

  // Les villes
  VECTEURS_VILLES.forEach((v) => {
    const p = projeter(v)
    if (p.z > 0) {
      ctx.beginPath()
      ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2)
      ctx.fillStyle = c.orange
      ctx.fill()
      ctx.lineWidth = 1.5
      ctx.strokeStyle = c.blanc
      ctx.stroke()
    }
  })

  // Le siège, avec une onde qui pulse
  const s = projeter(VECTEUR_SIEGE)
  if (s.z > 0) {
    const phase = (temps % 1800) / 1800
    ctx.beginPath()
    ctx.arc(s.x, s.y, 8 + phase * 22, 0, Math.PI * 2)
    ctx.globalAlpha = (1 - phase) * 0.7
    ctx.lineWidth = 2
    ctx.strokeStyle = c.vertFonce
    ctx.stroke()

    ctx.globalAlpha = 1
    ctx.beginPath()
    ctx.arc(s.x, s.y, 7, 0, Math.PI * 2)
    ctx.fillStyle = c.vertFonce
    ctx.fill()
    ctx.lineWidth = 2.5
    ctx.strokeStyle = c.blanc
    ctx.stroke()

    ctx.font = '700 14px system-ui, sans-serif'
    ctx.fillStyle = c.texte
    ctx.fillText(siege.nom, s.x + 14, s.y + 5)
  }
  ctx.globalAlpha = 1
}

// Globe 3D tracé à la main (aucune librairie). On peut le faire tourner à la souris ou au doigt.
// Les villes se règlent dans data/reseau.js.
// Prop facultative : pilote = { current: { tour, zoom, redessiner } } pour commander le globe depuis l'extérieur (voir Parcours).
export default function Globe({ pilote }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const css = getComputedStyle(canvas)
    const lire = (nom) => css.getPropertyValue(nom).trim()
    const c = {
      fond: lire('--fond-doux') || '#f4f6f3',
      blanc: lire('--blanc') || '#ffffff',
      texte: lire('--texte') || '#1f2a24',
      vert: lire('--vert') || '#0b7a43',
      vertFonce: lire('--vert-fonce') || '#075a31',
      orange: lire('--orange') || '#e9730c',
      orangeFonce: lire('--orange-fonce') || '#b85606',
    }

    // r = rotation du globe. On démarre avec le siège face à nous.
    const etat = { r: -siege.lon * RAD, v: reduit ? 0 : VITESSE_BASE, drag: false, x: 0, t: 0, w: 0, h: 0, extra: 0, zoom: 1 }
    let visible = true
    let id = 0
    let dernier = performance.now()

    const tracer = (maintenant) => {
      const commande = pilote ? pilote.current : null
      etat.extra = commande ? commande.tour : 0
      etat.zoom = commande ? commande.zoom : 1
      dessiner(ctx, etat.w, etat.h, etat, maintenant, c)
    }
    if (pilote) pilote.current.redessiner = reduit ? () => tracer(performance.now()) : null

    const mesurer = () => {
      const dpr = window.devicePixelRatio || 1
      etat.w = canvas.clientWidth
      etat.h = canvas.clientHeight
      canvas.width = Math.round(etat.w * dpr)
      canvas.height = Math.round(etat.h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      tracer(performance.now())
    }

    const boucle = (maintenant) => {
      const dt = Math.min(50, maintenant - dernier)
      dernier = maintenant
      if (!etat.drag) {
        etat.v += (VITESSE_BASE - etat.v) * 0.03 // retour doux à la vitesse normale
        etat.r += etat.v * dt
      }
      if (visible) tracer(maintenant)
      id = requestAnimationFrame(boucle)
    }

    const appuyer = (e) => {
      etat.drag = true
      etat.x = e.clientX
      etat.t = performance.now()
      canvas.setPointerCapture(e.pointerId)
    }
    const glisser = (e) => {
      if (!etat.drag) return
      const maintenant = performance.now()
      const dx = e.clientX - etat.x
      const dt = Math.max(8, maintenant - etat.t)
      etat.r += dx * 0.006
      etat.v = Math.max(-0.01, Math.min(0.01, (dx * 0.006) / dt))
      etat.x = e.clientX
      etat.t = maintenant
      if (reduit) tracer(maintenant)
    }
    const relacher = () => {
      etat.drag = false
    }

    const observeur = new ResizeObserver(mesurer)
    observeur.observe(canvas)
    const vue = new IntersectionObserver(([entree]) => {
      visible = entree.isIntersecting
    })
    vue.observe(canvas)

    canvas.addEventListener('pointerdown', appuyer)
    canvas.addEventListener('pointermove', glisser)
    canvas.addEventListener('pointerup', relacher)
    canvas.addEventListener('pointercancel', relacher)

    mesurer()
    if (!reduit) id = requestAnimationFrame(boucle)

    return () => {
      if (pilote) pilote.current.redessiner = null
      cancelAnimationFrame(id)
      observeur.disconnect()
      vue.disconnect()
      canvas.removeEventListener('pointerdown', appuyer)
      canvas.removeEventListener('pointermove', glisser)
      canvas.removeEventListener('pointerup', relacher)
      canvas.removeEventListener('pointercancel', relacher)
    }
  }, [pilote])

  return (
    <canvas
      ref={ref}
      className={styles.canvas}
      role="img"
      aria-label={`Globe terrestre montrant les liens entre ${siege.nom}, le siège, et ${villes.length} villes partenaires.`}
    />
  )
}