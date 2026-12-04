// "2026-12-01" devient "1 décembre 2026". Texte vide si la date est absente.
export function formatDate(iso) {
  const date = new Date(iso)
  if (!iso || Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
}

export function jourEtMois(iso) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return { jour: '', mois: '' }
  return {
    jour: date.toLocaleDateString('fr-FR', { day: 'numeric' }),
    mois: date.toLocaleDateString('fr-FR', { month: 'short' }).replace('.', ''),
  }
}