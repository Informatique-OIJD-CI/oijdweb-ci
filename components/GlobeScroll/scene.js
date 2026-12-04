import * as THREE from 'three'
import { MASQUE_TERRE } from '@/data/landMask'

// Scène 3D du globe. Ce fichier ne dépend pas de React : GlobeScroll.js l'appelle.
// Aucune ressource externe : les points viennent de data/landMask.js.

const RAD = Math.PI / 180
const LARGEUR_MASQUE = 360
const HAUTEUR_MASQUE = 180
const ORANGE = 0xff7a00
const CAMERA_Z = 4.6
const CHAMP = 35

// ---------- Outils ----------

function lireMasque() {
  const brut = atob(MASQUE_TERRE)
  const octets = new Uint8Array(brut.length)
  for (let i = 0; i < brut.length; i += 1) octets[i] = brut.charCodeAt(i)
  return (lon, lat) => {
    const colonne = Math.min(LARGEUR_MASQUE - 1, Math.max(0, Math.floor(lon + 180)))
    const ligne = Math.min(HAUTEUR_MASQUE - 1, Math.max(0, Math.floor(90 - lat)))
    const rang = ligne * LARGEUR_MASQUE + colonne
    return (octets[rang >> 3] >> (rang & 7)) & 1
  }
}

// Latitude / longitude (degrés) vers un point de la sphère.
// Convention : lon 0, lat 0 regarde la caméra (axe +z).
function versVecteur(lat, lon, rayon = 1) {
  const a = lat * RAD
  const o = lon * RAD
  return new THREE.Vector3(
    Math.cos(a) * Math.sin(o) * rayon,
    Math.sin(a) * rayon,
    Math.cos(a) * Math.cos(o) * rayon,
  )
}

const borner = (v, min, max) => Math.min(max, Math.max(min, v))
const lisser = (t) => t * t * (3 - 2 * t)
const sortie = (t) => 1 - (1 - t) ** 3

// Différence d'angle la plus courte, entre -PI et PI.
function ecart(a, b) {
  let d = (b - a) % (Math.PI * 2)
  if (d > Math.PI) d -= Math.PI * 2
  if (d < -Math.PI) d += Math.PI * 2
  return d
}

// ---------- Éléments de la scène ----------

function creerPoints(nombre, pixelRatio, petit) {
  const terre = lireMasque()
  const positions = []
  const pas = Math.PI * (3 - Math.sqrt(5))

  for (let i = 0; i < nombre; i += 1) {
    const y = 1 - (2 * (i + 0.5)) / nombre
    const r = Math.sqrt(1 - y * y)
    const t = i * pas
    const x = Math.cos(t) * r
    const z = Math.sin(t) * r
    const lat = Math.asin(y) / RAD
    const lon = Math.atan2(x, z) / RAD
    if (terre(lon, lat)) positions.push(x * 1.003, y * 1.003, z * 1.003)
  }

  const geometrie = new THREE.BufferGeometry()
  geometrie.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))

  const materiau = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTaille: { value: petit ? 2.4 : 2.9 },
      uRatio: { value: pixelRatio },
      uCouleur: { value: new THREE.Color(0xdff3e4) },
    },
    vertexShader: `
      uniform float uTaille;
      uniform float uRatio;
      varying float vFace;
      void main() {
        vec4 vue = modelViewMatrix * vec4(position, 1.0);
        vec3 normale = normalize(normalMatrix * position);
        vFace = smoothstep(-0.1, 0.45, dot(normale, normalize(-vue.xyz)));
        gl_PointSize = uTaille * uRatio * (${CAMERA_Z.toFixed(1)} / -vue.z);
        gl_Position = projectionMatrix * vue;
      }
    `,
    fragmentShader: `
      uniform vec3 uCouleur;
      varying float vFace;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        float bord = smoothstep(0.5, 0.32, d);
        gl_FragColor = vec4(uCouleur, bord * mix(0.1, 0.95, vFace));
      }
    `,
  })

  return new THREE.Points(geometrie, materiau)
}

function creerAtmosphere() {
  const materiau = new THREE.ShaderMaterial({
    transparent: true,
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: `
      varying vec3 vNormale;
      void main() {
        vNormale = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec3 vNormale;
      void main() {
        float intensite = pow(clamp(0.72 + dot(vNormale, vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 3.0);
        gl_FragColor = vec4(0.1, 0.8, 0.4, intensite * 0.22);
      }
    `,
  })
  return new THREE.Mesh(new THREE.SphereGeometry(1.08, 64, 48), materiau)
}

// Courbe qui relie deux lieux en passant au-dessus de la sphère.
function creerArc(depart, arrivee) {
  const a = versVecteur(depart.lat, depart.lon)
  const b = versVecteur(arrivee.lat, arrivee.lon)
  const angle = a.angleTo(b)
  const hauteur = 0.05 + 0.32 * (angle / Math.PI)
  const segments = 120
  const points = []

  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments
    const sa = Math.sin((1 - t) * angle) / Math.sin(angle)
    const sb = Math.sin(t * angle) / Math.sin(angle)
    const p = a.clone().multiplyScalar(sa).add(b.clone().multiplyScalar(sb))
    p.normalize().multiplyScalar(1.003 + hauteur * Math.sin(Math.PI * t))
    points.push(p)
  }

  const geometrie = new THREE.BufferGeometry().setFromPoints(points)
  geometrie.setDrawRange(0, 0)
  const ligne = new THREE.Line(
    geometrie,
    new THREE.LineBasicMaterial({ color: ORANGE, transparent: true, opacity: 0.95 }),
  )

  const tete = new THREE.Mesh(
    new THREE.SphereGeometry(0.016, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0xffffff }),
  )
  tete.visible = false

  return { ligne, tete, points, segments }
}

function creerRepere(etape, principal) {
  const groupe = new THREE.Group()
  const position = versVecteur(etape.lat, etape.lon, 1.004)
  groupe.position.copy(position)
  groupe.lookAt(position.clone().multiplyScalar(2))

  const centre = new THREE.Mesh(
    new THREE.SphereGeometry(principal ? 0.024 : 0.017, 20, 14),
    new THREE.MeshBasicMaterial({ color: principal ? ORANGE : 0xffffff }),
  )
  groupe.add(centre)

  const anneau = new THREE.Mesh(
    new THREE.RingGeometry(0.03, 0.036, 48),
    new THREE.MeshBasicMaterial({
      color: principal ? ORANGE : 0xffffff,
      transparent: true,
      opacity: 0.8,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  )
  groupe.add(anneau)

  return { groupe, anneau }
}

// ---------- Scène ----------

export function creerScene(canvas, etapes) {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
  const petit = window.innerWidth < 700

  const rendu = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  })
  rendu.setPixelRatio(pixelRatio)
  rendu.setClearColor(0x000000, 0)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(CHAMP, 1, 0.1, 20)
  camera.position.z = CAMERA_Z

  const globe = new THREE.Group()
  scene.add(globe)

  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.985, 64, 48),
    new THREE.MeshBasicMaterial({ color: 0x0a4a29 }),
  )
  globe.add(sphere)
  globe.add(creerPoints(petit ? 11000 : 19000, pixelRatio, petit))
  globe.add(creerAtmosphere())

  const departEtape = etapes[0]
  const arcs = etapes.slice(1).map((e) => {
    const arc = creerArc(departEtape, e)
    globe.add(arc.ligne)
    globe.add(arc.tete)
    return arc
  })

  const reperes = etapes.map((e, i) => {
    const repere = creerRepere(e, i === 0)
    globe.add(repere.groupe)
    return repere
  })

  // Placement du globe : à droite sur grand écran, en haut sur téléphone.
  let reglage = { x: 0, y: 0, echelle: 1 }
  function placer(largeur, hauteur) {
    const ratio = largeur / hauteur
    const hVisible = 2 * Math.tan((CHAMP * RAD) / 2) * CAMERA_Z
    const lVisible = hVisible * ratio
    if (ratio >= 1.05) {
      const x = lVisible * 0.2
      reglage = { x, y: 0, echelle: borner((lVisible / 2 - x - 0.06) / 1.08, 0.55, 1.08) }
    } else {
      reglage = { x: 0, y: hVisible * 0.17, echelle: borner((lVisible * 0.46) / 1.08, 0.45, 0.95) }
    }
  }

  function redimensionner(largeur, hauteur) {
    if (largeur === 0 || hauteur === 0) return
    rendu.setSize(largeur, hauteur, false)
    camera.aspect = largeur / hauteur
    camera.updateProjectionMatrix()
    placer(largeur, hauteur)
  }

  // Progression lissée : la scène suit le défilement avec un léger retard, ce qui donne la fluidité.
  let progres = 0
  let precedent = 0
  let apparition = 0
  const n = etapes.length

  function rendre(cible, tempsMs) {
    const dt = precedent === 0 ? 0.016 : Math.min((tempsMs - precedent) / 1000, 0.05)
    precedent = tempsMs
    const temps = tempsMs / 1000

    progres += (cible - progres) * (1 - Math.exp(-dt * 6))
    apparition = Math.min(1, apparition + dt / 1.8)
    const entree = sortie(apparition)

    // Étape courante et étape suivante.
    const f = borner(progres, 0, 1) * (n - 1)
    const i = Math.min(Math.floor(f), n - 2)
    const t = lisser(f - i)
    const a = etapes[i]
    const b = etapes[i + 1]

    const lat = (a.lat + (b.lat - a.lat) * t) * RAD
    const lonA = a.lon * RAD
    const lon = lonA + ecart(lonA, b.lon * RAD) * t

    // Le globe est décalé du centre de l'écran : on corrige l'angle pour que le lieu actif
    // se trouve bien face à la caméra, et pas un peu à côté.
    const visee = Math.atan2(-reglage.x, CAMERA_Z)
    const elevation = Math.atan2(-reglage.y, CAMERA_Z)
    globe.rotation.y = visee - lon + (1 - entree) * 2.4 + Math.sin(temps * 0.25) * 0.025
    globe.rotation.x = lat * 0.85 - elevation
    globe.position.set(reglage.x, reglage.y, 0)
    globe.scale.setScalar(reglage.echelle * (0.82 + 0.18 * entree))

    // Liaisons : chacune se trace quand on arrive à son étape, puis reste visible.
    arcs.forEach((arc, k) => {
      const avancement = borner(f - k, 0, 1)
      const trace = lisser(avancement)
      const nb = Math.floor(trace * arc.segments)
      arc.ligne.geometry.setDrawRange(0, nb + 1)
      const enCours = avancement > 0.001 && avancement < 0.999
      arc.tete.visible = enCours
      if (enCours) arc.tete.position.copy(arc.points[Math.min(nb, arc.segments)])
    })

    // Les repères apparaissent quand on les atteint, l'anneau de l'étape active pulse.
    reperes.forEach((repere, k) => {
      const atteint = k === 0 ? 1 : borner(f - (k - 1) * 1 - 0.4, 0, 0.6) / 0.6
      const echelle = lisser(atteint) * entree
      repere.groupe.scale.setScalar(Math.max(echelle, 0.0001))
      const actif = Math.abs(f - k) < 0.5
      const pulse = actif ? 1 + 0.35 * ((Math.sin(temps * 3) + 1) / 2) : 1
      repere.anneau.scale.setScalar(pulse)
      repere.anneau.material.opacity = actif ? 0.85 : 0.35
    })

    rendu.render(scene, camera)
  }

  function detruire() {
    scene.traverse((objet) => {
      if (objet.geometry) objet.geometry.dispose()
      if (objet.material) objet.material.dispose()
    })
    rendu.dispose()
  }

  return { rendre, redimensionner, detruire }
}