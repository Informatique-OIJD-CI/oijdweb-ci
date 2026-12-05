// Reçoit les formulaires du site et les transmet à l'équipe de l'OIJD
// (Telegram, Discord, WhatsApp ou e-mail : voir lib/notifier.js et .env.example).
import { NextResponse } from 'next/server'
import { actualites } from '@/data/actualites'
import { formulaires } from '@/data/formulaires'
import { site } from '@/data/site'
import { peutEnvoyer, peutEnvoyerGlobal } from '@/lib/envois'
import { canalDisponible, envoyerNotification } from '@/lib/notifier'

export const runtime = 'nodejs'

// Taille maximale d'une requête, en caractères.
const TAILLE_MAX = 12000

// Adresse e-mail simple : lettres, chiffres et . _ % + - seulement.
// Volontairement stricte : ni espace, ni guillemet, ni virgule, ni chevron.
const EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/

function repondre(corps, statut = 200) {
  return NextResponse.json(corps, { status: statut })
}

// Retire les caractères de contrôle. Les sauts de ligne ne sont gardés que dans les zones de texte.
function nettoyer(valeur, multiligne) {
  let texte = String(valeur ?? '')
    .replace(/\r\n/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
  if (!multiligne) texte = texte.replace(/\s+/g, ' ')
  return texte.trim()
}

export async function POST(request) {
  // 1. La requête doit venir de notre propre site.
  const origine = request.headers.get('origin')
  const hote = request.headers.get('host')
  try {
    if (!origine || new URL(origine).host !== hote) return repondre({ message: 'Requête refusée.' }, 403)
  } catch {
    return repondre({ message: 'Requête refusée.' }, 403)
  }

  // 2. Lecture du contenu, avec une taille maximale (vérifiée avant et après lecture).
  const annonce = Number(request.headers.get('content-length') || 0)
  if (annonce > TAILLE_MAX) return repondre({ message: 'Message trop long.' }, 413)

  let corps
  try {
    const texte = await request.text()
    if (texte.length > TAILLE_MAX) return repondre({ message: 'Message trop long.' }, 413)
    corps = JSON.parse(texte)
  } catch {
    return repondre({ message: 'Requête invalide.' }, 400)
  }
  // Le contenu doit être un objet (pas null, pas une liste, pas un nombre).
  if (!corps || typeof corps !== 'object' || Array.isArray(corps)) {
    return repondre({ message: 'Requête invalide.' }, 400)
  }

  // 3. Champ piège : un humain ne le remplit jamais. On répond "ok" sans rien envoyer.
  if (corps.siteweb) return repondre({ ok: true })

  // Seuls les formulaires déclarés dans data/formulaires.js sont acceptés.
  const config = typeof corps.type === 'string' && Object.hasOwn(formulaires, corps.type) ? formulaires[corps.type] : null
  if (!config) return repondre({ message: 'Formulaire inconnu.' }, 400)

  // 4. Limites d'envois : par adresse IP, puis pour l'ensemble du site.
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'inconnue'
  if (!peutEnvoyer(ip) || !peutEnvoyerGlobal()) {
    return repondre({ message: 'Trop d’envois récents. Réessayez dans quelques minutes.' }, 429)
  }

  // 5. Vérification de chaque champ (la même liste sert à l'affichage).
  const donnees = {}
  const erreurs = {}
  for (const champ of config.champs) {
    const valeur = nettoyer(corps[champ.nom], champ.type === 'textarea')
    donnees[champ.nom] = valeur

    if (!valeur) {
      if (champ.requis) erreurs[champ.nom] = 'Ce champ est obligatoire.'
      continue
    }
    if (champ.max && valeur.length > champ.max) erreurs[champ.nom] = `${champ.max} caractères maximum.`
    else if (champ.type === 'email' && !EMAIL.test(valeur)) erreurs[champ.nom] = 'Adresse e-mail invalide.'
    else if (champ.type === 'select' && !champ.options.includes(valeur)) erreurs[champ.nom] = 'Choix invalide.'
  }
  if (Object.keys(erreurs).length > 0) {
    return repondre({ message: 'Merci de corriger les champs signalés.', erreurs }, 422)
  }

  // 6. Un canal d'envoi doit être configuré.
  if (!canalDisponible()) {
    return repondre({ message: `Le formulaire n’est pas encore configuré. Écrivez-nous à ${site.email}.` }, 503)
  }

  // 7. Construction et envoi du message (texte brut uniquement, aucun HTML).
  // L'actualité concernée est retrouvée côté serveur à partir de son identifiant :
  // un visiteur ne peut donc pas écrire de texte libre dans l'objet du message.
  const actu = typeof corps.actualite === 'string' ? actualites.find((a) => a.id === corps.actualite) : null

  const lignes = config.champs
    .filter((c) => donnees[c.nom])
    .map((c) => (c.type === 'textarea' ? `${c.label} :\n${donnees[c.nom]}` : `${c.label} : ${donnees[c.nom]}`))
  if (actu) lignes.unshift(`Actualité concernée : ${actu.titre} (/actualites/${actu.id})`)

  const sujet = `[Site ${site.nom}] ${config.objet}${actu ? ` : ${actu.titre}` : ''}${donnees.sujet ? `, ${donnees.sujet}` : ''}`
  const date = new Date().toLocaleString('fr-FR', { timeZone: 'Africa/Abidjan' })
  const texte = `${lignes.join('\n\n')}\n\n---\nEnvoyé depuis le site le ${date}`
  const replyTo = donnees.email
    ? { name: (donnees.nom || '').replace(/["<>,;]/g, ''), address: donnees.email }
    : undefined

  try {
    await envoyerNotification({ sujet, texte, replyTo })
  } catch (erreur) {
    console.error('Envoi du formulaire impossible :', erreur.message)
    return repondre({ message: `L’envoi a échoué. Écrivez-nous directement à ${site.email}.` }, 502)
  }

  return repondre({ ok: true })
}
