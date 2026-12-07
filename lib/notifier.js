// Envoie une notification à l'équipe de l'OIJD.
// Le premier canal configuré dans .env.local est utilisé :
// 1. Telegram  2. Discord  3. WhatsApp (CallMeBot)  4. e-mail (SMTP)

const DELAI_MS = 10000

// Renvoie 'telegram', 'discord', 'whatsapp', 'email' ou null si rien n'est configuré.
export function canalDisponible() {
  const env = process.env
  if (env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID) return 'telegram'
  if (env.DISCORD_WEBHOOK_URL) return 'discord'
  if (env.WHATSAPP_PHONE && env.WHATSAPP_APIKEY) return 'whatsapp'
  if (env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASSWORD) return 'email'
  return null
}

async function viaTelegram(sujet, texte) {
  const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } = process.env
  const reponse = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    // Pas de "parse_mode" : le texte des visiteurs reste du texte brut.
    body: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text: `${sujet}\n\n${texte}`.slice(0, 4000),
      disable_web_page_preview: true,
    }),
    signal: AbortSignal.timeout(DELAI_MS),
  })
  if (!reponse.ok) throw new Error(`Telegram a répondu ${reponse.status}`)
}

async function viaDiscord(sujet, texte) {
  const adresse = process.env.DISCORD_WEBHOOK_URL
  if (!/^https:\/\/(discord|discordapp)\.com\/api\/webhooks\//.test(adresse)) {
    throw new Error('DISCORD_WEBHOOK_URL invalide')
  }
  const reponse = await fetch(adresse, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    // allowed_mentions vide : un visiteur ne peut pas déclencher @everyone.
    body: JSON.stringify({
      content: `**${sujet}**\n\n${texte}`.slice(0, 1900),
      allowed_mentions: { parse: [] },
    }),
    signal: AbortSignal.timeout(DELAI_MS),
  })
  if (!reponse.ok) throw new Error(`Discord a répondu ${reponse.status}`)
}

// WhatsApp via CallMeBot (service gratuit non officiel, un seul destinataire).
async function viaWhatsapp(sujet, texte) {
  const { WHATSAPP_PHONE, WHATSAPP_APIKEY } = process.env
  const adresse = new URL('https://api.callmebot.com/whatsapp.php')
  adresse.searchParams.set('phone', WHATSAPP_PHONE.replace(/[^\d]/g, ''))
  adresse.searchParams.set('apikey', WHATSAPP_APIKEY)
  adresse.searchParams.set('text', `${sujet}\n\n${texte}`.slice(0, 1000))

  const reponse = await fetch(adresse, { signal: AbortSignal.timeout(DELAI_MS) })
  if (!reponse.ok) throw new Error(`WhatsApp a répondu ${reponse.status}`)
}

// nodemailer n'est chargé que si le canal e-mail est utilisé.
async function viaEmail(sujet, texte, replyTo) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, MAIL_TO } = process.env
  const nodemailer = (await import('nodemailer')).default
  const port = Number(SMTP_PORT) || 465
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
  })
  await transport.sendMail({
    from: { name: 'Site OIJD', address: SMTP_USER },
    to: MAIL_TO || 'oijdciv@gmail.com',
    replyTo: replyTo || undefined,
    subject: sujet,
    text: texte,
  })
}

// Lève une erreur si l'envoi échoue.
export async function envoyerNotification({ sujet, texte, replyTo }) {
  const canal = canalDisponible()
  if (canal === 'telegram') return viaTelegram(sujet, texte)
  if (canal === 'discord') return viaDiscord(sujet, texte)
  if (canal === 'whatsapp') return viaWhatsapp(sujet, texte)
  if (canal === 'email') return viaEmail(sujet, texte, replyTo)
  throw new Error('Aucun canal d’envoi configuré')
}