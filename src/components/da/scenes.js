// Scènes 3D de la direction artistique SIPPEC (planche validée le 16/12/2026), modélisées en code.
// Chargé seulement dans le navigateur (import dynamique) ; chaque montage renvoie de quoi se détruire.
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

export const MARQUAGE = 'SIPPEC  PVC-U  110 × 6,6  PN16  ISO 1452-2:2009  AGRÉMENT ONEP  CÔTE D’IVOIRE'
const C = {
  anthracite: '#45494B', orange: '#E87A00', cyan: '#00AFE6', beton: '#B7B9B4', encre: '#1A1C1F',
  ivoire: '#E6E1D1', hydro: '#A3C2A8', feu: '#E4AEA9', roto: '#1B4FDC', rotoPro: '#222427',
}

const reduit = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const policeMarquage = () => getComputedStyle(document.documentElement).getPropertyValue('--font-doto').trim() || 'monospace'
let polices = null
const chargerPolices = () => {
  if (!polices) polices = document.fonts.load(`900 64px ${policeMarquage()}`).catch(() => null)
  return polices
}

const amortir = (a, b, vitesse, dt) => a + (b - a) * (1 - Math.exp(-vitesse * dt))
const sortie = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 4)

/* ---------- Boucle commune : une seule requestAnimationFrame pour toutes les scènes visibles ---------- */

const vues = new Set()
let raf = 0
let precedent = 0
function boucle(t) {
  raf = requestAnimationFrame(boucle)
  const dt = Math.min(0.05, Math.max(0, (t - precedent) / 1000))
  precedent = t
  for (const v of vues) {
    if (!v.visible) continue
    // Une image qui échoue arrête la scène et rend la main à l'image de repli
    try { v.frame(t / 1000, dt) } catch (err) { console.error(err); v.visible = false; if (v.zone) v.zone.dataset.scene = 'echec' }
  }
}
function inscrire(vue) {
  vues.add(vue)
  if (!raf) { precedent = performance.now(); raf = requestAnimationFrame(boucle) }
}
function desinscrire(vue) {
  vues.delete(vue)
  if (!vues.size && raf) { cancelAnimationFrame(raf); raf = 0 }
}
function observer(vue, el, cadrer) {
  vue.zone = el
  const ro = new ResizeObserver(() => cadrer())
  ro.observe(el)
  const io = new IntersectionObserver(([en]) => {
    vue.visible = en.isIntersecting && el.dataset.scene !== 'echec'
    if (en.isIntersecting) vue.entree?.()
  }, { rootMargin: '120px 0px' })
  io.observe(el)
  cadrer()
  inscrire(vue)
  return () => { ro.disconnect(); io.disconnect(); desinscrire(vue) }
}

function liberer(...scenes) {
  for (const s of scenes) {
    s.traverse((o) => {
      o.geometry?.dispose?.()
      const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []
      for (const m of mats) {
        for (const k of ['map', 'bumpMap', 'normalMap', 'roughnessMap']) m[k]?.dispose?.()
        m.dispose()
      }
    })
  }
}

function moteur(canvas, ratioMax = 2) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  r.setPixelRatio(Math.min(window.devicePixelRatio || 1, ratioMax))
  r.toneMapping = THREE.NeutralToneMapping
  r.shadowMap.enabled = true
  r.shadowMap.type = THREE.PCFShadowMap
  const pm = new THREE.PMREMGenerator(r)
  const salle = new RoomEnvironment()
  const env = pm.fromScene(salle, 0.04).texture
  pm.dispose()
  liberer(salle)
  return { r, env, fin: () => { env.dispose(); r.dispose() } }
}

function scene3D(env, intensite = 0.9) {
  const s = new THREE.Scene()
  s.environment = env
  s.environmentIntensity = intensite
  return s
}

function eclairage(scene, { pos = [4, 8, 5], intensite = 2.2, zone = 5, opacite = 0.22, solY = 0 } = {}) {
  const l = new THREE.DirectionalLight(0xffffff, intensite)
  l.position.set(...pos)
  l.castShadow = true
  l.shadow.mapSize.set(2048, 2048)
  Object.assign(l.shadow.camera, { left: -zone, right: zone, top: zone, bottom: -zone, near: 0.5, far: 40 })
  l.shadow.bias = -0.0004
  l.shadow.normalBias = 0.03
  l.shadow.radius = 6
  scene.add(l, l.target)
  const sol = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShadowMaterial({ opacity: opacite }))
  sol.rotation.x = -Math.PI / 2
  sol.position.y = solY
  sol.receiveShadow = true
  scene.add(sol)
  return { l, sol }
}

function distance(camera, aspect, largeur, hauteur) {
  const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
  return Math.max(largeur / (2 * t * aspect), hauteur / (2 * t))
}

/* ---------- Modèles ---------- */

// Tube : coupe franche chanfreinée d'un côté, emboîture à gorge de joint de l'autre.
function geometrieTube({ R, e, L, Ls = 1.1 }) {
  const r = R - e, Rs = R + e * 1.12, Rsi = R + 0.006, t = 0.2, ch = 0.03
  const p = []
  const v = (x, y) => p.push(new THREE.Vector2(x, y))
  v(r, 0); v(R - ch, 0); v(R - ch, 0); v(R, ch * 1.7); v(R, ch * 1.7)
  v(R, L - Ls - t); v(Rs, L - Ls)
  v(Rs, L - Ls * 0.64); v(Rs + 0.035, L - Ls * 0.52); v(Rs + 0.035, L - Ls * 0.34); v(Rs, L - Ls * 0.22)
  v(Rs, L); v(Rs, L); v(Rsi, L); v(Rsi, L)
  v(Rsi, L - Ls * 0.22); v(Rsi + 0.028, L - Ls * 0.34); v(Rsi + 0.028, L - Ls * 0.52); v(Rsi, L - Ls * 0.64)
  v(Rsi, L - Ls); v(r, L - Ls - t); v(r, 0)
  const g = new THREE.LatheGeometry(p, 160)
  g.translate(0, -L / 2, 0)
  return g
}

const matiereTube = (couleur = C.anthracite) =>
  new THREE.MeshPhysicalMaterial({ color: couleur, roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.2 })

// Bande de marquage jet d'encre enroulée sur le tube ; dessiner(f) imprime de gauche à droite.
function marquage({ R, longueur, hauteur, angle, centre, encre = '#EEF0EC', texte = MARQUAGE }) {
  const W = 4096, H = Math.max(32, Math.round((W * hauteur) / longueur))
  const c = document.createElement('canvas')
  c.width = W; c.height = H
  const ctx = c.getContext('2d')
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  let taille = H * 0.74
  const police = () => `900 ${taille}px ${policeMarquage()}`
  const mesurer = () => {
    taille = H * 0.74
    ctx.font = police()
    const m = ctx.measureText(texte).width
    if (m > W * 0.97) taille *= (W * 0.97) / m
  }
  mesurer()
  const dessiner = (f) => {
    ctx.clearRect(0, 0, W, H)
    ctx.save()
    ctx.beginPath(); ctx.rect(0, 0, W * Math.min(1, f), H); ctx.clip()
    ctx.font = police(); ctx.fillStyle = encre; ctx.textBaseline = 'middle'
    ctx.fillText(texte, W * 0.012, H * 0.54)
    ctx.restore()
    tex.needsUpdate = true
  }
  const g = new THREE.PlaneGeometry(longueur, hauteur, 220, 4)
  const pos = g.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i), w = pos.getY(i), a = angle - w / R
    pos.setXYZ(i, R * Math.sin(a), centre + u, R * Math.cos(a))
  }
  g.computeVertexNormals()
  const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({
    map: tex, transparent: true, roughness: 0.55, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
  }))
  mesh.renderOrder = 2
  return { mesh, dessiner, changer: (t) => { texte = t; mesurer() } }
}

/* ---------- Le tube marqué et ses cotes (accueil, configurateur, fiches tubes) ---------- */

export function monterOuverture(zone, { texte = MARQUAGE, couleur = C.anthracite, encre = '#EEF0EC', cadrage = 'hero' } = {}) {
  const canvas = zone.querySelector('canvas')
  const R_ = reduit()
  const { r, env, fin } = moteur(canvas)
  const scene = scene3D(env, 0.85)
  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 200)
  const R = 0.55, e = 0.066, L = 7, Ls = 1.1
  eclairage(scene, { pos: [2.5, 9, 6], zone: 6, opacite: 0.2, solY: -(R + e * 1.12 + 0.035) })
  const tube = new THREE.Group()
  const corps = new THREE.Mesh(geometrieTube({ R, e, L, Ls }), matiereTube(couleur))
  corps.castShadow = true; corps.receiveShadow = true
  tube.add(corps)
  tube.rotation.set(0, 0.5, -Math.PI / 2)
  scene.add(tube)

  let mk = null, impression = R_ ? 1 : 0, debut = -1, detruit = false
  const lancer = () => { if (mk && !R_ && impression === 0 && debut < 0) debut = performance.now() }

  const calque = zone.querySelector('.calque')
  const groupe = calque?.querySelector('g')
  const traits = groupe ? Array.from({ length: 8 }, () => groupe.appendChild(document.createElementNS('http://www.w3.org/2000/svg', 'line'))) : []
  const lab = calque ? Object.fromEntries([...calque.querySelectorAll('.cote')].map((el) => [el.dataset.cote, el])) : {}
  if (lab.diametre) lab.diametre.style.textAlign = 'right'
  if (lab.paroi) lab.paroi.style.textAlign = 'right'
  if (lab.emboiture) lab.emboiture.style.textAlign = 'center'
  const P = {
    haut: new THREE.Vector3(-R, -L / 2, 0), bas: new THREE.Vector3(R, -L / 2, 0),
    paroi: new THREE.Vector3(-(R - e / 2), -L / 2, 0),
    emb: new THREE.Vector3(R + e * 1.12 + 0.035, L / 2 - Ls * 0.43, 0),
  }
  const tmp = new THREE.Vector3()
  let w = 1, h = 1
  const ecran = (p) => { tmp.copy(p); tube.localToWorld(tmp); tmp.project(camera); return [((tmp.x + 1) / 2) * w, ((1 - tmp.y) / 2) * h] }
  const seg = (l, x1, y1, x2, y2) => { l.setAttribute('x1', x1.toFixed(1)); l.setAttribute('y1', y1.toFixed(1)); l.setAttribute('x2', x2.toFixed(1)); l.setAttribute('y2', y2.toFixed(1)) }
  const place = (el, x, y, tx, ty) => { if (el) el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(${tx}, ${ty})` }
  function cotes() {
    if (traits.length < 8) return
    const [hx, hy] = ecran(P.haut), [bx, by] = ecran(P.bas), [px, py] = ecran(P.paroi), [ex, ey] = ecran(P.emb)
    const xc = Math.min(hx, bx) - 34
    seg(traits[0], hx - 6, hy, xc - 8, hy); seg(traits[1], bx - 6, by, xc - 8, by)
    seg(traits[2], xc, hy, xc, by)
    seg(traits[3], xc - 5, hy + 5, xc + 5, hy - 5); seg(traits[4], xc - 5, by + 5, xc + 5, by - 5)
    place(lab.diametre, xc - 14, (hy + by) / 2, '-100%', '-50%')
    const lx = px - 26, ly = py - 72
    seg(traits[5], px, py, lx, ly); seg(traits[6], lx, ly, lx - 14, ly)
    place(lab.paroi, lx - 20, ly, '-100%', '-50%')
    seg(traits[7], ex, ey + 4, ex, ey + 46)
    place(lab.emboiture, ex, ey + 52, '-50%', '0%')
    const vis = ex > 60 && ex < w - 60 ? 'visible' : 'hidden'
    if (lab.emboiture) lab.emboiture.style.visibility = vis
    traits[7].style.visibility = vis
  }

  const base = new THREE.Vector3(), cible = new THREE.Vector3()
  let sx = 0, sy = 0, mx = 0, my = 0
  const bouger = (ev) => { mx = (ev.clientX / innerWidth) * 2 - 1; my = (ev.clientY / innerHeight) * 2 - 1 }
  if (!R_) addEventListener('pointermove', bouger, { passive: true })
  function cadrer() {
    w = canvas.clientWidth; h = canvas.clientHeight
    if (!w || !h) return
    r.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    const portrait = camera.aspect < 1.4
    let d, decal
    if (cadrage === 'centre') {
      // Fiches et configurateur : le tube entier, coupe franche à gauche, cotes comprises.
      d = distance(camera, camera.aspect, portrait ? 6.2 : 8.6, portrait ? 2.6 : 2.8)
      decal = portrait ? -2.3 : -0.3
    } else {
      // Accueil : sur mobile le tube dépasse à droite, l'extrémité coupée et ses cotes restent dans l'écran.
      d = distance(camera, camera.aspect, portrait ? 4.4 : 9.0, portrait ? 2.2 : 2.6)
      decal = portrait ? -2.75 : -0.6
    }
    base.set(decal, d * 0.17 + 0.1, d)
    cible.set(decal, -0.2, 0)
  }
  const vue = {
    visible: false,
    entree: lancer,
    frame(t, dt) {
      sx = amortir(sx, mx, 2.5, dt); sy = amortir(sy, my, 2.5, dt)
      camera.position.set(base.x + sx * 0.5, base.y - sy * 0.25, base.z)
      camera.lookAt(cible)
      if (mk && debut >= 0) {
        impression = Math.min(1, (performance.now() - debut) / 2800)
        mk.dessiner(impression)
        if (impression >= 1) debut = -1
      }
      r.render(scene, camera)
      cotes()
    },
  }
  chargerPolices().then(() => {
    if (detruit) return
    const lg = 5.1
    mk = marquage({ R: R + 0.0016, longueur: lg, hauteur: 0.16, angle: -0.3, centre: -L / 2 + 0.35 + lg / 2, texte, encre })
    tube.add(mk.mesh)
    mk.dessiner(impression)
    if (vue.visible) lancer()
  })
  const arreter = observer(vue, zone, cadrer)
  calque?.classList.add('visible')
  const reimprimer = () => {
    if (!mk) return
    impression = R_ ? 1 : 0
    mk.dessiner(impression)
    debut = R_ ? -1 : performance.now()
  }
  return {
    rejouer: reimprimer,
    marquer(t) { texte = t; if (mk) { mk.changer(t); reimprimer() } },
    detruire() {
      detruit = true
      arreter()
      removeEventListener('pointermove', bouger)
      traits.forEach((l) => l.remove())
      calque?.classList.remove('visible')
      liberer(scene)
      fin()
    },
  }
}

/* ---------- Portail : trois mondes dans un seul canvas (et hero d'univers : un seul monde) ---------- */

// 0 quand le panneau a sa largeur normale, 1 quand il est large : l'objet glisse alors à droite du texte.
const ouvert = (a) => THREE.MathUtils.smoothstep(a, 0.9, 1.8)

// Cadre un objet (hauteur apparente y0 à y1, largeur l) entre la marge haute réservée au texte et le bas du panneau.
function cadrageObjet(y0, y1, l, a, marge, s) {
  const m = THREE.MathUtils.lerp(marge, 0.1, ouvert(a))
  const Hv = Math.max((y1 - y0) / (0.97 - m), l / (Math.max(a, 0.3) * 0.86)) * (1 - 0.05 * s)
  return { Hv, ty: y1 - (0.5 - m) * Hv }
}

function mondePlasturgie(env, R_) {
  const scene = scene3D(env, 0.95)
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
  eclairage(scene, { pos: [3, 9, 6], zone: 5, opacite: 0.24, solY: 0 })
  const R = 0.55, e = 0.066, L = 5.4, Ls = 1.0
  const tube = new THREE.Group()
  const corps = new THREE.Mesh(geometrieTube({ R, e, L, Ls }), matiereTube())
  corps.castShadow = true
  tube.add(corps)
  tube.position.y = L / 2
  scene.add(tube)
  let mk = null, debut = -1, avant = 0, detruit = false
  chargerPolices().then(() => {
    if (detruit) return
    mk = marquage({ R: R + 0.0016, longueur: 3.7, hauteur: 0.13, angle: 0, centre: -L / 2 + 0.3 + 1.85 })
    mk.dessiner(1)
    tube.add(mk.mesh)
  })
  const tanDemi = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
  return {
    scene, camera, fond: new THREE.Color(C.cyan),
    fin() { detruit = true },
    maj(t, dt, s, a, marge) {
      tube.rotation.y = (R_ ? 0 : Math.sin(t * 0.4) * 0.55) * (1 - s) - 0.12 * s
      if (mk) {
        if (s > 0.5 && avant <= 0.5 && !R_) debut = performance.now()
        avant = s
        if (debut >= 0) {
          const f = Math.min(1, (performance.now() - debut) / 1600)
          mk.dessiner(f)
          if (f >= 1) debut = -1
        }
      }
      const { Hv, ty } = cadrageObjet(0, 5.5, 1.5, a, marge, s)
      const tx = -(0.12 * THREE.MathUtils.smoothstep(a, 0.25, 0.5) + 0.12 * ouvert(a)) * Hv * a
      camera.position.set(tx, ty + 0.6, Hv / (2 * tanDemi))
      camera.lookAt(tx, ty, 0)
    },
  }
}

function mondePeinture(env, R_) {
  const scene = scene3D(env, 1.0)
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
  eclairage(scene, { pos: [2.5, 8, 4], zone: 3, opacite: 0.26, solY: 0 })
  const seau = new THREE.Group()
  scene.add(seau)
  const p = []
  const v = (x, y) => p.push(new THREE.Vector2(x, y))
  v(0, 0); v(0.74, 0); v(0.74, 0); v(0.765, 0.03); v(0.77, 0.05)
  v(0.86, 1.0); v(0.885, 1.02); v(0.885, 1.06); v(0.87, 1.08); v(0.875, 1.13); v(0.9, 1.15); v(0.9, 1.19); v(0.88, 1.2)
  v(0.895, 1.26); v(0.94, 1.27); v(0.945, 1.3); v(0.93, 1.32); v(0.9, 1.322); v(0.9, 1.322); v(0.872, 1.3)
  v(0.85, 1.25); v(0.75, 0.07); v(0.75, 0.07); v(0, 0.07)
  const plastique = new THREE.MeshPhysicalMaterial({ color: '#F3F3F0', roughness: 0.38, clearcoat: 0.25, clearcoatRoughness: 0.4 })
  const corps = new THREE.Mesh(new THREE.LatheGeometry(p, 120), plastique)
  corps.castShadow = true; corps.receiveShadow = true
  seau.add(corps)
  // Reflets d'environnement atténués : la peinture garde la teinte Royal au lieu de virer au pêche.
  const peinture = new THREE.MeshPhysicalMaterial({ color: C.orange, roughness: 0.2, clearcoat: 0.6, clearcoatRoughness: 0.08, envMapIntensity: 0.4 })
  const g = new THREE.RingGeometry(0.001, 0.842, 128, 40)
  const pos = g.attributes.position
  const base = Float32Array.from(pos.array)
  const surface = new THREE.Mesh(g, peinture)
  surface.rotation.x = -Math.PI / 2
  surface.position.y = 1.08
  surface.receiveShadow = true
  seau.add(surface)
  const arc = new THREE.CatmullRomCurve3(Array.from({ length: 15 }, (_, i) => {
    const a = (Math.PI * i) / 14
    return new THREE.Vector3(Math.cos(a) * 0.925, Math.sin(a) * 0.6, 0)
  }))
  const anse = new THREE.Mesh(new THREE.TubeGeometry(arc, 80, 0.014, 10), new THREE.MeshStandardMaterial({ color: '#9DA2A6', metalness: 1, roughness: 0.3 }))
  anse.castShadow = true
  const pivotAnse = new THREE.Group()
  pivotAnse.position.y = 1.16
  pivotAnse.rotation.x = -1.18
  pivotAnse.add(anse)
  seau.add(pivotAnse)
  for (const sx of [-1, 1]) {
    const oreille = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.12, 0.11), plastique)
    oreille.position.set(sx * 0.915, 1.16, 0)
    seau.add(oreille)
  }
  const coulure = new THREE.Group()
  const goutte = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.2, 6, 14), peinture)
  goutte.position.set(0, 1.07, 0.885)
  const trainee = new THREE.Mesh(new THREE.CapsuleGeometry(0.021, 0.16, 6, 12), peinture)
  trainee.position.set(0, 1.24, 0.905)
  coulure.add(goutte, trainee)
  coulure.rotation.y = -0.55
  seau.add(coulure)
  const direction = new THREE.Vector3(0, 0.5, 0.87).normalize()
  const tanDemi = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
  const decalage = new THREE.Vector3()
  return {
    scene, camera, fond: new THREE.Color(C.orange),
    fin() {},
    maj(t, dt, s, a, marge) {
      if (!R_) seau.rotation.y = t * 0.22
      const amp = R_ ? 0 : 0.004 + 0.03 * s
      for (let i = 0; i < pos.count; i++) {
        const x = base[i * 3], y = base[i * 3 + 1]
        const rho = Math.hypot(x, y)
        const bord = 1 - Math.pow(rho / 0.842, 4)
        pos.setZ(i, amp * bord * (Math.sin(rho * 20 - t * 5.2) * Math.exp(-rho * 1.4) + 0.35 * Math.sin(x * 6 + t * 1.3) * Math.cos(y * 5 - t)))
      }
      pos.needsUpdate = true
      g.computeVertexNormals()
      const { Hv, ty: sc } = cadrageObjet(-0.385, 1.623, 1.9, a, marge, s)
      const ty = sc / direction.z
      const tx = -0.22 * ouvert(a) * Hv * a
      camera.position.copy(direction).multiplyScalar(Hv / (2 * tanDemi)).add(decalage.set(tx, ty, 0))
      camera.lookAt(tx, ty, 0)
    },
  }
}

function mondeFinition(env, R_) {
  const scene = scene3D(env, 1.0)
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
  eclairage(scene, { pos: [-3, 8, 6], zone: 4, opacite: 0.24, solY: 0 })
  const W = 1.2, H = 2.4, E = 0.026
  const bord = new THREE.MeshStandardMaterial({ color: '#F2F1EC', roughness: 0.95 })
  const dos = new THREE.MeshStandardMaterial({ color: '#BDBBB3', roughness: 0.9 })
  const groupe = new THREE.Group()
  scene.add(groupe)
  const plaques = [C.ivoire, C.hydro, C.feu].map((couleur, i) => {
    const face = new THREE.MeshStandardMaterial({ color: couleur, roughness: 0.82 })
    const m = new THREE.Mesh(new THREE.BoxGeometry(W, H, E), [bord, bord, bord, bord, face, dos])
    m.position.set(W / 2, H / 2, 0)
    m.castShadow = true; m.receiveShadow = true
    // Éventail dans le plan des plaques, pivot au coin bas gauche : les trois parements restent visibles.
    const pivot = new THREE.Group()
    pivot.position.set(-W / 2, 0.002, i * 0.045)
    pivot.add(m)
    groupe.add(pivot)
    return pivot
  })
  const angles = [0, 0.17, 0.34]
  const dir = new THREE.Vector3(0.18, 0.2, 0.96).normalize()
  const tanDemi = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
  const cible = new THREE.Vector3()
  return {
    scene, camera, fond: new THREE.Color(C.beton),
    fin() {},
    maj(t, dt, s, a, marge) {
      plaques.forEach((p, i) => { p.rotation.z = angles[i] * (1 + 0.6 * s) })
      groupe.rotation.y = R_ ? 0 : Math.sin(t * 0.3) * 0.14 * (1 - s)
      const { Hv, ty } = cadrageObjet(0, 2.7, 2.3, a, marge, s)
      cible.set(-0.4 - 0.2 * ouvert(a) * Hv * a, ty, 0.05)
      camera.position.copy(dir).multiplyScalar(Hv / (2 * tanDemi)).add(cible)
      camera.lookAt(cible)
    },
  }
}

const MONDES = { plasturgie: mondePlasturgie, peinture: mondePeinture, finition: mondeFinition }

export function monterPortail(zone) {
  const canvas = zone.querySelector(':scope > canvas')
  const R_ = reduit()
  const { r, env, fin } = moteur(canvas, 1.5)
  r.setScissorTest(true)
  const retraits = []
  const mondes = [...zone.querySelectorAll('.univers[data-univers]')].map((el) => {
    const m = MONDES[el.dataset.univers](env, R_)
    m.el = el; m.s = 0; m.cible = 0
    m.titre = el.querySelector('.texte > div')
    m.detail = el.querySelector('.detail')
    const on = () => { m.cible = 1 }, off = () => { m.cible = 0 }
    for (const [n, f] of [['pointerenter', on], ['pointerleave', off], ['focusin', on], ['focusout', off]]) {
      el.addEventListener(n, f)
      retraits.push(() => el.removeEventListener(n, f))
    }
    return m
  })
  const cadrer = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight
    if (w && h) r.setSize(w, h, false)
  }
  const vue = {
    visible: false,
    frame(t, dt) {
      const rc = canvas.getBoundingClientRect()
      for (const m of mondes) {
        const b = m.el.getBoundingClientRect()
        const x = b.left - rc.left, y = rc.bottom - b.bottom, w = b.width, h = b.height
        if (w < 2 || h < 2) continue
        const actif = m.el.classList.contains('actif')
        m.s = amortir(m.s, actif ? 1 : m.cible, R_ ? 60 : 4, dt)
        // Part du panneau occupée par le texte, mesurée : l'objet 3D se place en dessous (ou à droite si le panneau est large).
        let bas = m.titre ? m.titre.getBoundingClientRect().bottom : b.top
        if (actif && w / h < 0.9 && m.detail) bas = Math.max(bas, m.detail.getBoundingClientRect().bottom)
        const marge = Math.min(0.62, Math.max(0.1, (bas - b.top + 24) / h))
        m.camera.aspect = w / h
        m.maj(t, dt, m.s, w / h, marge)
        m.camera.updateProjectionMatrix()
        r.setViewport(x, y, w, h)
        r.setScissor(x, y, w, h)
        r.setClearColor(m.fond, 1)
        r.render(m.scene, m.camera)
      }
    },
  }
  const arreter = observer(vue, zone, cadrer)
  return () => {
    arreter()
    retraits.forEach((f) => f())
    mondes.forEach((m) => { m.fin(); liberer(m.scene) })
    fin()
  }
}

/* ---------- La cuve en 360° ---------- */

function geometrieCuve({ H, R, amp, pas }) {
  const p = []
  const v = (x, y) => p.push(new THREE.Vector2(x, y))
  const rc = 0.09
  v(0, 0); v(R - rc, 0)
  for (let i = 1; i <= 8; i++) { const a = -Math.PI / 2 + (i / 8) * (Math.PI / 2); v(R - rc + rc * Math.cos(a), rc + rc * Math.sin(a)) }
  const yEpaule = H - 0.38
  for (let y = rc + 0.01; y < yEpaule; y += 0.006) {
    const k = (y - 0.16) / pas
    const n = y > 0.16 && y < yEpaule - 0.05 ? Math.pow(Math.sin(Math.PI * (k - Math.floor(k))), 8) : 0
    v(R + amp * n, y)
  }
  const rCol = 0.27
  for (let i = 0; i <= 28; i++) { const a = (i / 28) * (Math.PI / 2); v(rCol + (R - rCol) * Math.cos(a), yEpaule + (H - yEpaule) * Math.sin(a)) }
  v(rCol, H + 0.05); v(rCol, H + 0.05); v(0, H + 0.05)
  return new THREE.LatheGeometry(p, 128)
}

function modeleCuve({ H, R, amp, pas, couleur, oreilles }) {
  const g = new THREE.Group()
  const mat = new THREE.MeshPhysicalMaterial({ color: couleur, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.45 })
  const corps = new THREE.Mesh(geometrieCuve({ H, R, amp, pas }), mat)
  corps.castShadow = true; corps.receiveShadow = true
  g.add(corps)
  const noir = new THREE.MeshPhysicalMaterial({ color: '#1C1E21', roughness: 0.5, clearcoat: 0.2 })
  const couvercle = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.31, 0.09, 56), noir)
  couvercle.position.y = H + 0.095
  couvercle.castShadow = true
  g.add(couvercle)
  for (const rot of [0, Math.PI / 2]) {
    const nervure = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.05, 0.05), noir)
    nervure.position.y = H + 0.16
    nervure.rotation.y = rot
    g.add(nervure)
  }
  if (oreilles) {
    for (let k = 0; k < 4; k++) {
      const support = new THREE.Group()
      support.rotation.y = Math.PI / 4 + (k * Math.PI) / 2
      const o = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.2, 0.17), mat)
      o.position.set(0, H - 0.17, R * 0.66)
      o.rotation.x = 0.55
      o.castShadow = true
      support.add(o)
      g.add(support)
    }
  }
  const robinet = new THREE.Group()
  const sortieR = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.16, 20), noir)
  sortieR.rotation.x = Math.PI / 2
  sortieR.position.z = 0.08
  const levier = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.025, 0.03), noir)
  levier.position.set(0, 0.05, 0.12)
  robinet.add(sortieR, levier)
  robinet.position.set(0, 0.22, R - 0.02)
  g.add(robinet)
  return g
}

export function monterCuve(zone, { modele = 'cuve' } = {}) {
  const canvas = zone.querySelector('canvas')
  const R_ = reduit()
  const { r, env, fin } = moteur(canvas)
  const scene = scene3D(env, 0.95)
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100)
  eclairage(scene, { pos: [3, 8, 5], zone: 3, opacite: 0.24, solY: 0 })
  const modeles = {
    cuve: modeleCuve({ H: 1.9, R: 0.74, amp: 0.022, pas: 0.15, couleur: C.roto, oreilles: true }),
    pro: modeleCuve({ H: 2.3, R: 0.7, amp: 0.05, pas: 0.118, couleur: C.rotoPro, oreilles: false }),
  }
  scene.add(modeles.cuve, modeles.pro)
  let actuel = modele === 'pro' ? 'pro' : 'cuve'
  modeles.cuve.visible = actuel === 'cuve'
  modeles.pro.visible = actuel === 'pro'
  const controles = new OrbitControls(camera, canvas)
  canvas.style.touchAction = 'pan-y'
  Object.assign(controles, { enableZoom: false, enablePan: false, enableDamping: true, dampingFactor: 0.08, autoRotate: !R_, autoRotateSpeed: 1.3, minPolarAngle: 0.8, maxPolarAngle: 1.62 })
  let reprise
  const debutGeste = () => { controles.autoRotate = false; clearTimeout(reprise) }
  const finGeste = () => { if (!R_) reprise = setTimeout(() => { controles.autoRotate = true }, 3500) }
  controles.addEventListener('start', debutGeste)
  controles.addEventListener('end', finGeste)
  const hauteur = () => (actuel === 'cuve' ? 1.9 : 2.3)
  function cadrer() {
    const w = canvas.clientWidth, h = canvas.clientHeight
    if (!w || !h) return
    r.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    const d = distance(camera, camera.aspect, 2.4, hauteur() + 0.9)
    const dir = camera.position.lengthSq() ? camera.position.clone().sub(controles.target).normalize() : new THREE.Vector3(0.62, 0.3, 0.72).normalize()
    controles.target.set(0, hauteur() / 2, 0)
    camera.position.copy(dir.multiplyScalar(d)).add(controles.target)
    controles.update()
  }
  // Rotation au clavier ou aux boutons : un huitième de tour, amorti (immédiat si mouvement réduit)
  const axe = new THREE.Vector3(0, 1, 0)
  let virage = 0
  const vue = {
    visible: false,
    frame() {
      if (Math.abs(virage) > 0.0005) {
        const pas = R_ ? virage : virage * 0.16
        virage -= pas
        const v = camera.position.clone().sub(controles.target).applyAxisAngle(axe, pas)
        camera.position.copy(controles.target).add(v)
      }
      controles.update()
      r.render(scene, camera)
    },
  }
  const arreter = observer(vue, zone, cadrer)
  return {
    tourner(sens) {
      debutGeste()
      virage += sens * (Math.PI / 4)
      finGeste()
    },
    changer(m) {
      actuel = m === 'pro' ? 'pro' : 'cuve'
      modeles.cuve.visible = actuel === 'cuve'
      modeles.pro.visible = actuel === 'pro'
      cadrer()
    },
    detruire() {
      arreter()
      clearTimeout(reprise)
      controles.removeEventListener('start', debutGeste)
      controles.removeEventListener('end', finGeste)
      controles.dispose()
      liberer(scene)
      fin()
    },
  }
}

/* ---------- Le mur éclaté : parpaing, Crépi, Fixoprim, Enduit P77, Royal (ordre des fiches P77 et Royal) ---------- */

function texture(largeur, hauteur, dessin) {
  const c = document.createElement('canvas')
  c.width = largeur; c.height = hauteur
  dessin(c.getContext('2d'), largeur, hauteur)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}

/**
 * @param {HTMLElement} zone
 * @param {{ surEcart?: (v: number) => void, finale?: string }} [options]
 */
export function monterMur(zone, { surEcart, finale = '#EBC3A1' } = {}) {
  const canvas = zone.querySelector('canvas')
  const R_ = reduit()
  const { r, env, fin } = moteur(canvas)
  const scene = scene3D(env, 0.9)
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100)
  const W = 2.6, H = 1.8
  eclairage(scene, { pos: [-3.5, 7, 6], zone: 4, opacite: 0.2, solY: -H / 2 - 0.001 })
  const parpaing = texture(1024, 709, (ctx, w, h) => {
    ctx.fillStyle = '#8F918C'; ctx.fillRect(0, 0, w, h)
    const ppm = w / W, bw = 0.5 * ppm, bh = 0.2 * ppm, j = 0.012 * ppm
    for (let row = 0, y = h; y > -bh; row++, y -= bh) {
      for (let x = row % 2 ? -bw / 2 : 0; x < w; x += bw) {
        const g = 160 + Math.round(Math.random() * 14)
        ctx.fillStyle = `rgb(${g},${g + 2},${g - 3})`
        ctx.fillRect(x + j / 2, y - bh + j / 2, bw - j, bh - j)
      }
    }
    for (let i = 0; i < 26000; i++) {
      ctx.fillStyle = `rgba(${Math.random() < 0.5 ? '0,0,0' : '255,255,255'},${Math.random() * 0.12})`
      ctx.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5)
    }
  })
  const grain = texture(512, 512, (ctx, w, h) => {
    const img = ctx.createImageData(w, h)
    for (let i = 0; i < img.data.length; i += 4) { const v = 110 + Math.random() * 145; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255 }
    ctx.putImageData(img, 0, 0)
  })
  grain.wrapS = grain.wrapT = THREE.RepeatWrapping
  grain.repeat.set(3, 2)
  grain.colorSpace = THREE.NoColorSpace
  // Mortier : grain visible en couleur, pour que le Crépi se distingue des enduits lisses.
  const mortier = texture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#B4B1A6'; ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 52000; i++) {
      ctx.fillStyle = Math.random() < 0.5 ? `rgba(70,66,58,${Math.random() * 0.22})` : `rgba(240,238,230,${Math.random() * 0.3})`
      const s = 1 + Math.random() * 2.2
      ctx.fillRect(Math.random() * w, Math.random() * h, s, s)
    }
  })
  mortier.wrapS = mortier.wrapT = THREE.RepeatWrapping
  mortier.repeat.set(3, 2)
  const DEF = [
    { ep: 0.2, couleur: '#A6A8A3', rugosite: 0.95, face: parpaing },
    { ep: 0.05, couleur: '#FFFFFF', rugosite: 1, bosse: grain, carte: mortier },
    { ep: 0.022, couleur: '#E7ECEE', rugosite: 0.9 },
    { ep: 0.028, couleur: '#F2F2EE', rugosite: 0.82 },
    { ep: 0.022, couleur: finale, rugosite: 0.94 },
  ]
  const pasEscalier = 0.36
  let z = 0
  const couches = DEF.map((d, i) => {
    const largeur = W - i * pasEscalier
    const plat = new THREE.MeshStandardMaterial({ color: d.couleur, roughness: d.rugosite, map: d.carte ?? null, bumpMap: d.bosse ?? null, bumpScale: d.bosse ? 3.5 : 1 })
    const face = d.face ? new THREE.MeshStandardMaterial({ map: d.face, roughness: d.rugosite }) : plat
    const m = new THREE.Mesh(new THREE.BoxGeometry(largeur, H, d.ep), [plat, plat, plat, plat, face, plat])
    m.castShadow = true; m.receiveShadow = true
    const x = (W - largeur) / 2
    const z0 = z + d.ep / 2
    z += d.ep
    m.position.set(x, 0, z0)
    m.userData = { x, z0, i, largeur, ep: d.ep, y: 0 }
    scene.add(m)
    return m
  })
  const calque = zone.querySelector('[data-reperes]')
  const reperes = couches.map((_, i) => {
    const el = document.createElement('span')
    el.className = 'repere'
    el.textContent = String(i + 1)
    el.setAttribute('aria-hidden', 'true')
    calque?.appendChild(el)
    return el
  })
  let ecart = 0, ecartCible = 0, active = -1, auto = null, dejaVu = false
  const tmp = new THREE.Vector3()
  let w = 1, h = 1
  function cadrer() {
    w = canvas.clientWidth; h = canvas.clientHeight
    if (!w || !h) return
    r.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    const d = distance(camera, camera.aspect, 3.9, 3.0)
    camera.position.copy(new THREE.Vector3(-0.5, 0.36, 0.79).normalize().multiplyScalar(d)).add(new THREE.Vector3(0.2, -0.05, 0.45))
    camera.lookAt(0.2, -0.05, 0.45)
  }
  const vue = {
    visible: false,
    entree() {
      if (dejaVu) return
      dejaVu = true
      if (R_) { ecartCible = ecart = 0.6; surEcart?.(0.6); return }
      auto = { debut: performance.now() / 1000 }
    },
    frame(t, dt) {
      if (auto) {
        const k = sortie((t - auto.debut) / 1.6)
        ecartCible = 0.6 * k
        surEcart?.(ecartCible)
        if (k >= 1) auto = null
      }
      ecart = R_ ? ecartCible : amortir(ecart, ecartCible, 9, dt)
      couches.forEach((m, i) => {
        const u = m.userData
        u.y = R_ ? (i === active ? 0.08 : 0) : amortir(u.y, i === active ? 0.08 : 0, 10, dt)
        m.position.set(u.x, u.y, u.z0 + ecart * i * 0.42)
        tmp.set(u.x - u.largeur / 2 + 0.13, u.y + H / 2 - 0.15, m.position.z + u.ep / 2)
        tmp.project(camera)
        reperes[i].style.transform = `translate(${(((tmp.x + 1) / 2) * w).toFixed(1)}px, ${(((1 - tmp.y) / 2) * h).toFixed(1)}px)`
      })
      r.render(scene, camera)
    },
  }
  const arreter = observer(vue, zone, cadrer)
  return {
    regler(v) { auto = null; ecartCible = Math.min(1, Math.max(0, v)) },
    activer(i) { active = i },
    detruire() {
      arreter()
      reperes.forEach((el) => el.remove())
      for (const t of [parpaing, grain, mortier]) t.dispose()
      liberer(scene)
      fin()
    },
  }
}
