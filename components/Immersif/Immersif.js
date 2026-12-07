import fs from 'node:fs'
import path from 'node:path'
import Image from 'next/image'
import Link from 'next/link'

// Portrait : utilise la photo si elle existe dans public/images/bureau/<slug>.webp, sinon les initiales.
export function Portrait({ slug, nom, className = '' }) {
  const ok = fs.existsSync(path.join(process.cwd(), 'public', 'images', 'bureau', `${slug}.webp`))
  const ini = nom.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('')
  return (
    <div className={`portrait ${className}`}>
      {ok ? <Image src={`/images/bureau/${slug}.webp`} alt={nom} fill sizes="(min-width:900px) 360px,80vw" /> : <span aria-label={nom}>{ini}</span>}
    </div>
  )
}

// Tuile photo plein cadre avec voile vert.
export function Tuile({ src, alt = '', badge, titre, texte, extra, href, large, visible, ratio }) {
  const Tag = href ? Link : 'div'
  return (
    <Tag {...(href ? { href } : {})} className={`tuile ${large ? 'large' : ''} ${visible ? 'visible' : ''}`} style={ratio ? { aspectRatio: ratio } : undefined} data-r>
      <Image src={src} alt={alt} fill sizes={large ? '100vw' : '(min-width:900px) 33vw,80vw'} />
      {badge ? <span className="num">{badge}</span> : null}
      <div><h3>{titre}</h3>{texte ? <p>{texte}</p> : null}{extra}</div>
    </Tag>
  )
}

// Chemin de la photo d'un membre si le fichier existe, sinon null.
export function photoBureau(slug) {
  return fs.existsSync(path.join(process.cwd(), 'public', 'images', 'bureau', `${slug}.webp`)) ? `/images/bureau/${slug}.webp` : null
}
