// Protège /admin par identifiant + mot de passe (variables d'environnement).
// Next.js 16 : ce fichier remplace l'ancien middleware.js.
// - Comparaison en temps constant (lib/securite.js).
// - Blocage après 5 échecs pendant 15 minutes, par adresse IP (lib/limite.js).
import { NextResponse } from 'next/server'
import { effacer, noterEchec, secondesRestantes } from '@/lib/limite'
import { comparerSecurise, lireIdentifiants } from '@/lib/securite'

function refuser() {
  return new NextResponse('Authentification requise.', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="OIJD admin"' },
  })
}

export function proxy(request) {
  const user = process.env.ADMIN_USER
  const password = process.env.ADMIN_PASSWORD

  // Si les variables ne sont pas définies, l'admin reste fermé.
  if (!user || !password) {
    return new NextResponse('Admin non configuré.', { status: 503 })
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'inconnue'

  // Trop d'échecs récents : on bloque, même avec le bon mot de passe.
  const attente = secondesRestantes(ip)
  if (attente > 0) {
    return new NextResponse('Trop de tentatives. Réessayez plus tard.', {
      status: 429,
      headers: { 'Retry-After': String(attente) },
    })
  }

  const identifiants = lireIdentifiants(request.headers.get('authorization') || '')

  // Première visite sans identifiants : le navigateur affiche la fenêtre de connexion.
  if (!identifiants) return refuser()

  // Les deux comparaisons sont toujours faites (pas d'arrêt anticipé).
  const userOk = comparerSecurise(identifiants.user, user)
  const passwordOk = comparerSecurise(identifiants.password, password)

  if (userOk && passwordOk) {
    effacer(ip)
    return NextResponse.next()
  }

  noterEchec(ip)
  return refuser()
}

export const config = { matcher: ['/admin/:path*'] }
