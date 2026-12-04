// Protège /admin par identifiant + mot de passe (variables d'environnement).
// Next.js 16 : ce fichier remplace l'ancien middleware.js.
import { NextResponse } from 'next/server'

export function proxy(request) {
  const user = process.env.ADMIN_USER
  const password = process.env.ADMIN_PASSWORD

  // Si les variables ne sont pas définies, l'admin reste fermé.
  if (!user || !password) {
    return new NextResponse('Admin non configuré.', { status: 503 })
  }

  const header = request.headers.get('authorization') || ''
  const [scheme, encoded] = header.split(' ')

  if (scheme === 'Basic' && encoded) {
    const [u, p] = atob(encoded).split(':')
    if (u === user && p === password) {
      return NextResponse.next()
    }
  }

  return new NextResponse('Authentification requise.', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="OIJD admin"' },
  })
}

export const config = { matcher: ['/admin/:path*'] }