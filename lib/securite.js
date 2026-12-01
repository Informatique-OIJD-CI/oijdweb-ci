// Compare deux textes en prenant le même temps, qu'ils soient proches ou non.
export function comparerSecurise(a, b) {
  const x = String(a)
  const y = String(b)
  const longueur = Math.max(x.length, y.length)
  let difference = x.length ^ y.length

  for (let i = 0; i < longueur; i++) {
    difference |= (x.charCodeAt(i) || 0) ^ (y.charCodeAt(i) || 0)
  }

  return difference === 0
}

// Lit l'en-tête "Authorization: Basic ..." et renvoie { user, password } ou null.
export function lireIdentifiants(enTete) {
  const [schema, encode] = enTete.split(' ')
  if (schema !== 'Basic' || !encode) return null

  try {
    const octets = Uint8Array.from(atob(encode), (c) => c.charCodeAt(0))
    const texte = new TextDecoder().decode(octets)
    const position = texte.indexOf(':') // le mot de passe peut contenir des ":"
    if (position < 0) return null

    return {
      user: texte.slice(0, position),
      password: texte.slice(position + 1),
    }
  } catch {
    return null
  }
}