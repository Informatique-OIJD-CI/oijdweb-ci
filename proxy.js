// Protège /admin par identifiant + mot de passe (variables d'environnement).
// Next.js 15 ou moins : renommez ce fichier en middleware.js et la fonction en "middleware".
import { NextResponse } from 'next/server'
import { effacer, noterEchec, secondesRestantes } from '@/lib/limite'
import { comparerSecurise, lireIdentifiants } from '@/lib/securite'

export function proxy(request) {
  const user = process.env.ADMIN_USER
  const password = process.env.ADMIN_PASSWORD

  // Si les variables ne sont pas définies, l'admin reste fermé.
  if (!user || !password) {
    return new NextResponse('Admin non configuré.', { status: 503 })
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'inconnue'

  const attente = secondesRestantes(ip)
  if (attente > 0) {
    return new NextResponse('Trop de tentatives. Réessayez plus tard.', {
      status: 429,
      headers: { 'Retry-After': String(attente) },
    })
  }

  const identifiants = lireIdentifiants(request.headers.get('authorization') || '')

  if (identifiants) {
    // On évalue les deux tests pour ne pas révéler lequel est faux.
    const userOk = comparerSecurise(identifiants.user, user)
    const passwordOk = comparerSecurise(identifiants.password, password)

    if (userOk && passwordOk) {
      effacer(ip)
      return NextResponse.next()
    }

    noterEchec(ip)
  }

  return new NextResponse('Authentification requise.', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="OIJD admin"' },
  })
}

export const config = { matcher: ['/admin/:path*'] }