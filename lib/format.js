// Met une date "2026-12-01" au format lisible : 1 décembre 2026.
export function formatDate(iso) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// "ABDOUL-AMID GNELBIN" devient "AG" (initiales des deux premiers mots).
export function initiales(nom) {
  return String(nom)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((mot) => mot[0].toUpperCase())
    .join('')
}