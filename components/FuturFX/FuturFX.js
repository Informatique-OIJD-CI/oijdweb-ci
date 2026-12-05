'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Effets : progression, lueur, apparition au scroll, compteurs, inclinaison des cartes, orbe 3D.
export default function FuturFX() {
  const chemin = usePathname()
  useEffect(() => {
    const barre = document.getElementById('fx-bar'), lueur = document.getElementById('fx-glow'), racine = document.documentElement
    const defiler = () => { const h = racine.scrollHeight - innerHeight; if (barre) barre.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%' }
    const bouger = (e) => {
      if (lueur) lueur.style.transform = `translate(${e.clientX}px,${e.clientY}px)`
      racine.style.setProperty('--mx', ((e.clientX / innerWidth - .5) * 40).toFixed(1))
      racine.style.setProperty('--my', ((.5 - e.clientY / innerHeight) * 40).toFixed(1))
    }
    addEventListener('scroll', defiler, { passive: true }); addEventListener('pointermove', bouger, { passive: true })
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return
      const n = e.target; n.classList.add('vu'); io.unobserve(n)
      if (n.dataset.count) {
        const fin = +n.dataset.count, suf = n.dataset.suf || '', t0 = performance.now()
        const pas = (t) => { const p = Math.min((t - t0) / 1800, 1); n.textContent = (fin > 1900 && fin < 2100 ? Math.round(fin * (1 - (1 - p) ** 3)) : Math.round(fin * (1 - (1 - p) ** 3)).toLocaleString('fr-FR')) + suf; if (p < 1) requestAnimationFrame(pas) }
        requestAnimationFrame(pas)
      }
    }), { threshold: 0.12 })
    document.querySelectorAll('[data-r],[data-count]').forEach((n) => io.observe(n))
    const cartes = [...document.querySelectorAll('.fx-card')]
    const incl = (e) => { const r = e.currentTarget.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; e.currentTarget.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-6px)` }
    const rest = (e) => { e.currentTarget.style.transform = '' }
    cartes.forEach((c) => { c.addEventListener('pointermove', incl); c.addEventListener('pointerleave', rest) })
    defiler()
    return () => { removeEventListener('scroll', defiler); removeEventListener('pointermove', bouger); io.disconnect(); cartes.forEach((c) => { c.removeEventListener('pointermove', incl); c.removeEventListener('pointerleave', rest) }) }
  }, [chemin])
  return (<><div id="fx-bar" /><div id="fx-glow" aria-hidden="true" /></>)
}
