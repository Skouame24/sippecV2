'use client'

/*
  Nature morte SIPPEC en WebGL : une pile de tubes PVC et PEHD marqués, des conduits orange et PPR,
  un seau Royal, un nuancier qui s'ouvre et une pile de plaques Plakivoire.
  Entrée chorégraphiée, parallaxe au pointeur, mise au point sur un métier au survol des liens du hero,
  recul de la caméra au défilement. Aucune ressource externe : éclairage par Lightformers, textures dessinées.
*/
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, RoundedBox } from '@react-three/drei'
import { useEffect, useMemo, useRef, type MutableRefObject } from 'react'
import * as THREE from 'three'

export type Focus = 'plasturgie' | 'peinture' | 'finition' | null

type Props = {
  focus: MutableRefObject<Focus>
  actif: boolean
  calme: boolean
  /** Scène sous le texte (mobile) : cadrage centré sur l'ensemble */
  centre?: boolean
  onPret?: () => void
}

/* ── Courbes ─────────────────────────────────────────────────────────── */
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const expoOut = (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x))
const backOut = (x: number, s = 1.2) => {
  const c = s + 1
  return 1 + c * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2)
}
/** Progression 0→1 d'une étape qui commence à `debut` et dure `duree` secondes */
const etape = (t: number, debut: number, duree: number) => clamp01((t - debut) / duree)
const amortir = (actuel: number, cible: number, lambda: number, dt: number) => THREE.MathUtils.damp(actuel, cible, lambda, dt)

/* ── Textures dessinées ──────────────────────────────────────────────── */
function policeTitre() {
  if (typeof document === 'undefined') return 'Arial'
  return getComputedStyle(document.documentElement).getPropertyValue('--font-geomanist').trim() || 'Arial'
}

function textureMarquage(fond: string, encre: string, bandes?: string) {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 2048
  const ctx = c.getContext('2d')!
  ctx.fillStyle = fond
  ctx.fillRect(0, 0, c.width, c.height)
  if (bandes) {
    ctx.fillStyle = bandes
    for (const u of [0.18, 0.5, 0.82]) ctx.fillRect(u * c.width - 7, 0, 14, c.height)
  }
  ctx.save()
  ctx.translate(0.75 * c.width + 9, c.height)
  ctx.rotate(-Math.PI / 2)
  ctx.fillStyle = encre
  ctx.font = `500 26px ${policeTitre()}`
  const ligne = 'SIPPEC   PVC-U   Ø 110 × 5,3   PN 16   NF EN ISO 1452   CÔTE D’IVOIRE   '
  for (let x = 40; x < c.height; x += ctx.measureText(ligne).width) ctx.fillText(ligne, x, 0)
  ctx.restore()
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}

function textureEtiquetteRoyal(logo: HTMLImageElement | null) {
  const c = document.createElement('canvas')
  c.width = 2048
  c.height = 640
  const ctx = c.getContext('2d')!
  const g = ctx.createLinearGradient(0, 0, c.width, 0)
  g.addColorStop(0, '#d9480f')
  g.addColorStop(0.32, '#f0761f')
  g.addColorStop(0.5, '#f6a13a')
  g.addColorStop(0.68, '#f0761f')
  g.addColorStop(1, '#d9480f')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, c.width, c.height)
  // Trame fine de l'étiquette
  ctx.globalAlpha = 0.07
  ctx.fillStyle = '#7a2300'
  for (let x = 0; x < c.width; x += 18) for (let y = 0; y < c.height; y += 18) ctx.fillRect(x, y, 9, 9)
  ctx.globalAlpha = 1
  // Bandeau du logo
  const cx = c.width / 2
  ctx.fillStyle = '#c63a12'
  ctx.fillRect(cx - 230, 36, 460, 112)
  if (logo) {
    ctx.save()
    ctx.filter = 'brightness(0) invert(1)'
    const h = 72
    const w = (logo.width / logo.height) * h
    ctx.drawImage(logo, cx - w / 2, 56, w, h)
    ctx.restore()
  }
  // Arc argenté
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'
  ctx.lineWidth = 10
  ctx.beginPath()
  ctx.moveTo(cx - 640, 300)
  ctx.quadraticCurveTo(cx, 160, cx + 640, 260)
  ctx.stroke()
  const police = policeTitre()
  ctx.fillStyle = '#ffffff'
  ctx.textAlign = 'center'
  ctx.font = `900 176px ${police}`
  ctx.fillText('ROYAL', cx, 450)
  ctx.font = `500 50px ${police}`
  ctx.fillText('Peinture vinylique mate', cx, 530)
  ctx.font = `500 30px ${police}`
  ctx.fillText('INTÉRIEUR   ·   30 KG', cx, 590)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}

/* ── Tube creux ──────────────────────────────────────────────────────── */
type TubeProps = {
  r: number
  e: number
  L: number
  materiau: THREE.Material
  interieur: THREE.Material
  tranche: THREE.Material
  position?: [number, number, number]
  refGroupe?: (g: THREE.Group | null) => void
}

function Tube({ r, e, L, materiau, interieur, tranche, position, refGroupe }: TubeProps) {
  const geo = useMemo(
    () => ({
      ext: new THREE.CylinderGeometry(r, r, L, 72, 1, true),
      int: new THREE.CylinderGeometry(r - e, r - e, L, 72, 1, true),
      bord: new THREE.RingGeometry(r - e, r, 72, 1),
    }),
    [r, e, L],
  )
  return (
    <group position={position} ref={refGroupe}>
      <group rotation={[0, 0, -Math.PI / 2]}>
        <mesh geometry={geo.ext} material={materiau} castShadow />
        <mesh geometry={geo.int} material={interieur} />
        <mesh geometry={geo.bord} material={tranche} position={[0, L / 2, 0]} rotation={[-Math.PI / 2, 0, 0]} />
        <mesh geometry={geo.bord} material={tranche} position={[0, -L / 2, 0]} rotation={[Math.PI / 2, 0, 0]} />
      </group>
    </group>
  )
}

/* ── Scène ───────────────────────────────────────────────────────────── */
const L_TUBE = 4.6
const BASE_X = -L_TUBE / 2 + 0.2
const CENTRES: Record<string, THREE.Vector3> = {
  plasturgie: new THREE.Vector3(1.0, 0.6, -0.3),
  peinture: new THREE.Vector3(-0.3, 0.3, 0.9),
  finition: new THREE.Vector3(-2.1, 0.25, -0.8),
}
const REPOS = new THREE.Vector3(-1.75, 0.55, 0.55)
const REPOS_PORTRAIT = new THREE.Vector3(-0.35, 1.7, 0.2)
const DECALAGE = new THREE.Vector3(-1.0, 0, 0.35)
const DECALAGE_PORTRAIT = new THREE.Vector3(0, 0.7, 0)
const REPOS_CENTRE = new THREE.Vector3(-0.35, 0.42, 0.25)
const TMP = new THREE.Vector3()
const NUANCIER = ['#f15e22', '#f39a3d', '#f2cf6a', '#efe6cf', '#d6cdbb', '#a9bfa4', '#3f9a55', '#2c7f86', '#008cc8', '#0a5195', '#b4473a', '#7d4f2e', '#3b4045', '#cfd3d6', '#f7f6f2']

function Nature({ focus, calme, centre = false, onPret }: Omit<Props, 'actif'>) {
  const { camera, size } = useThree()
  const t0 = useRef<number | null>(null)
  const pointeur = useRef({ x: 0, y: 0, cx: 0, cy: 0 })
  const tubes = useRef<(THREE.Group | null)[]>([])
  const petits = useRef<THREE.Group>(null)
  const seau = useRef<THREE.Group>(null)
  const lames = useRef<(THREE.Group | null)[]>([])
  const plaques = useRef<(THREE.Group | null)[]>([])
  const etat = useRef({ ouverture: 0, glisse: 0, leve: 0, az: 0, el: 0, rayon: 0, cible: new THREE.Vector3(), init: false })
  const logo = useRef<HTMLImageElement | null>(null)

  // Matériaux
  const m = useMemo(() => {
    const gris = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.45 })
    const noir = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.5, clearcoat: 0.2, clearcoatRoughness: 0.5 })
    const dedansGris = new THREE.MeshStandardMaterial({ color: '#6f777d', roughness: 0.7, side: THREE.BackSide })
    const dedansNoir = new THREE.MeshStandardMaterial({ color: '#15171a', roughness: 0.8, side: THREE.BackSide })
    const trancheGris = new THREE.MeshStandardMaterial({ color: '#b9bfc3', roughness: 0.55, side: THREE.DoubleSide })
    const trancheNoir = new THREE.MeshStandardMaterial({ color: '#2a2d31', roughness: 0.6, side: THREE.DoubleSide })
    const orange = new THREE.MeshPhysicalMaterial({ color: '#f06a24', roughness: 0.35, clearcoat: 0.5 })
    const ppr = new THREE.MeshPhysicalMaterial({ color: '#3f9a55', roughness: 0.35, clearcoat: 0.5 })
    const dedansCouleur = new THREE.MeshStandardMaterial({ color: '#3a2a20', roughness: 0.8, side: THREE.BackSide })
    const trancheOrange = new THREE.MeshStandardMaterial({ color: '#e86222', roughness: 0.5, side: THREE.DoubleSide })
    const tranchePpr = new THREE.MeshStandardMaterial({ color: '#378a4b', roughness: 0.5, side: THREE.DoubleSide })
    const blanc = new THREE.MeshPhysicalMaterial({ color: '#f7f7f5', roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.2 })
    const etiquette = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.35, clearcoat: 0.8, clearcoatRoughness: 0.25 })
    const metal = new THREE.MeshStandardMaterial({ color: '#c9ccd0', roughness: 0.25, metalness: 1 })
    return { gris, noir, dedansGris, dedansNoir, trancheGris, trancheNoir, orange, ppr, dedansCouleur, trancheOrange, tranchePpr, blanc, etiquette, metal }
  }, [])

  // Textures (après chargement de la police et du logo)
  useEffect(() => {
    let annule = false
    const img = new Image()
    img.src = '/marque/logo-sippec.svg'
    const dessiner = () => {
      if (annule) return
      m.gris.map = textureMarquage('#a6adb2', '#59616a')
      m.noir.map = textureMarquage('#1d1f22', '#9aa3ab', '#0a86c4')
      m.etiquette.map = textureEtiquetteRoyal(logo.current)
      for (const mat of [m.gris, m.noir, m.etiquette]) mat.needsUpdate = true
    }
    img.onload = () => {
      logo.current = img
      document.fonts.ready.then(dessiner)
    }
    img.onerror = () => document.fonts.ready.then(dessiner)
    return () => {
      annule = true
    }
  }, [m])

  // Pointeur sur toute la fenêtre (le texte du hero recouvre la toile)
  useEffect(() => {
    const bouger = (e: PointerEvent) => {
      pointeur.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointeur.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', bouger, { passive: true })
    return () => window.removeEventListener('pointermove', bouger)
  }, [])

  // Pile de tubes : 3 + 2 + 1, extrémités vers la caméra
  const R = 0.25
  const E = 0.022
  const L = L_TUBE
  const pile = useMemo(() => {
    const h = Math.sqrt(3) * R
    return [
      { p: [0, R, -2 * R], noir: false },
      { p: [0, R, 0], noir: true },
      { p: [0, R, 2 * R], noir: false },
      { p: [0, R + h, -R], noir: false },
      { p: [0, R + h, R], noir: true },
      { p: [0, R + 2 * h, 0], noir: false },
    ] as { p: [number, number, number]; noir: boolean }[]
  }, [])

  const plaquesDef = [
    { c: '#efe8d4', y: 0 },
    { c: '#b9d9b4', y: 1 },
    { c: '#efc6c9', y: 2 },
    { c: '#efe8d4', y: 3 },
  ]

  useFrame((state, dt) => {
    const d = Math.min(dt, 1 / 20)
    if (t0.current === null) {
      t0.current = state.clock.elapsedTime
      onPret?.()
    }
    const t = calme ? 99 : state.clock.elapsedTime - (t0.current ?? 0)
    const f = focus.current
    const portrait = !centre && size.width / size.height < 0.9
    const scroll = typeof window !== 'undefined' ? clamp01(window.scrollY / window.innerHeight) : 0

    // Pointeur amorti
    const p = pointeur.current
    p.cx = amortir(p.cx, calme ? 0 : p.x, 3, d)
    p.cy = amortir(p.cy, calme ? 0 : p.y, 3, d)

    // ── Tubes : glissent depuis le fond, en vague
    etat.current.glisse = amortir(etat.current.glisse, f === 'plasturgie' ? 1 : 0, 4, d)
    const ordre = [5, 3, 4, 0, 1, 2]
    ordre.forEach((idx, k) => {
      const g = tubes.current[idx]
      if (!g) return
      const debut = 0.1 + k * 0.075 - k * k * 0.004
      const a = expoOut(etape(t, debut, 1.3))
      const sortie = idx === 5 ? 0.6 : idx === 3 || idx === 4 ? 0.25 : 0
      g.position.x = BASE_X + (1 - a) * -5.5 + sortie * etat.current.glisse + Math.sin(t * 0.6 + idx) * 0.008
    })
    if (petits.current) {
      const a = expoOut(etape(t, 0.55, 1.1))
      petits.current.position.z = 1.15 + (1 - a) * 1.6
      petits.current.rotation.y = -0.18 + (1 - a) * 0.35
    }

    // ── Seau : descend et se pose
    if (seau.current) {
      const a = etape(t, 0.32, 0.95)
      seau.current.position.y = (1 - backOut(a, 1.1)) * 1.6
      seau.current.rotation.y = -0.35 + 0.9 * expoOut(a) + 0.3 * etat.current.ouverture
    }

    // ── Nuancier : les lames s'ouvrent en éventail
    etat.current.ouverture = amortir(etat.current.ouverture, f === 'peinture' ? 1 : 0, 4, d)
    const n = lames.current.length
    lames.current.forEach((g, i) => {
      if (!g) return
      const a = expoOut(etape(t, 0.85 + i * 0.035, 1.1))
      const ecart = THREE.MathUtils.degToRad(92 + 58 * etat.current.ouverture)
      const cible = -0.25 + (i / (n - 1)) * ecart
      g.rotation.y = cible * a + Math.sin(t * 0.8 + i * 0.4) * 0.006
    })

    // ── Plaques : se posent l'une sur l'autre
    etat.current.leve = amortir(etat.current.leve, f === 'finition' ? 1 : 0, 4, d)
    plaques.current.forEach((g, i) => {
      if (!g) return
      const a = expoOut(etape(t, 0.2 + i * 0.09, 0.9))
      const haut = i === plaquesDef.length - 1
      g.position.y = 0.022 + i * 0.046 + (1 - a) * (0.9 + i * 0.25) + (haut ? etat.current.leve * 0.32 : i === 2 ? etat.current.leve * 0.12 : 0)
      g.rotation.z = haut ? etat.current.leve * 0.12 : 0
    })

    // ── Caméra : orbite autour d'une cible qui suit le métier survolé
    const intro = expoOut(etape(t, 0, 2.4))
    const base = centre ? 10.6 : portrait ? 11.5 : 9.2
    const rayonCible = base * (1.22 - 0.22 * intro) * (1 - 0.14 * scroll) * (f ? 0.86 : 1)
    etat.current.rayon = etat.current.rayon ? amortir(etat.current.rayon, rayonCible, 3, d) : rayonCible
    const azCible = 0.62 + (1 - intro) * 0.35 + p.cx * 0.1 + (f === 'plasturgie' ? 0.12 : f === 'finition' ? -0.1 : 0)
    const elCible = 0.42 + p.cy * 0.04 + scroll * 0.12
    etat.current.az = etat.current.az ? amortir(etat.current.az, azCible, 3, d) : azCible
    etat.current.el = etat.current.el ? amortir(etat.current.el, elCible, 3, d) : elCible

    const cible = TMP.copy(f ? CENTRES[f] : centre ? REPOS_CENTRE : portrait ? REPOS_PORTRAIT : REPOS)
    if (f && !centre) cible.add(portrait ? DECALAGE_PORTRAIT : DECALAGE)
    if (!etat.current.init) {
      etat.current.cible.copy(cible)
      etat.current.init = true
    } else etat.current.cible.lerp(cible, 1 - Math.exp(-3 * d))

    const r = etat.current.rayon
    const az = etat.current.az
    const el = etat.current.el
    camera.position.set(
      etat.current.cible.x + r * Math.cos(el) * Math.sin(az),
      etat.current.cible.y + r * Math.sin(el),
      etat.current.cible.z + r * Math.cos(el) * Math.cos(az),
    )
    camera.lookAt(etat.current.cible)
  })

  return (
    <>
      {/* Pile de tubes, orientée en diagonale vers le fond */}
      <group position={[1.15, 0, -0.45]} rotation={[0, -0.5, 0]}>
        {pile.map((tube, i) => (
          <Tube
            key={i}
            r={R}
            e={E}
            L={L}
            position={[BASE_X, tube.p[1], tube.p[2]]}
            materiau={tube.noir ? m.noir : m.gris}
            interieur={tube.noir ? m.dedansNoir : m.dedansGris}
            tranche={tube.noir ? m.trancheNoir : m.trancheGris}
            refGroupe={(g) => {
              tubes.current[i] = g
            }}
          />
        ))}
      </group>

      {/* Conduits orange et tubes PPR posés devant */}
      <group ref={petits} position={[0.9, 0, 1.15]}>
        {[0, 1, 2].map((i) => (
          <Tube key={`o${i}`} r={0.075} e={0.009} L={2.6} position={[0, 0.075, i * 0.155]} materiau={m.orange} interieur={m.dedansCouleur} tranche={m.trancheOrange} />
        ))}
        {[0, 1].map((i) => (
          <Tube key={`p${i}`} r={0.062} e={0.011} L={2.2} position={[0.25, 0.075 * 2 + 0.06 + 0.002, 0.08 + i * 0.13]} materiau={m.ppr} interieur={m.dedansCouleur} tranche={m.tranchePpr} />
        ))}
      </group>

      {/* Seau Royal */}
      <group position={[-0.75, 0, 0.35]}>
        <group ref={seau}>
          <Seau blanc={m.blanc} etiquette={m.etiquette} metal={m.metal} />
        </group>
      </group>

      {/* Nuancier en éventail, à plat */}
      <group position={[-0.05, 0.004, 1.3]} rotation={[0, -0.35, 0]}>
        {NUANCIER.map((c, i) => (
          <group
            key={c}
            ref={(g) => {
              lames.current[i] = g
            }}
            position={[0, i * 0.0065, 0]}
          >
            <RoundedBox args={[1.05, 0.006, 0.19]} radius={0.003} smoothness={2} position={[0.48, 0, 0]}>
              <meshStandardMaterial color={c} roughness={0.55} />
            </RoundedBox>
            <mesh position={[0.08, 0.0035, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.16, 0.17]} />
              <meshStandardMaterial color="#ffffff" roughness={0.7} />
            </mesh>
          </group>
        ))}
        <mesh position={[0.02, 0.05, 0]}>
          <cylinderGeometry args={[0.022, 0.022, 0.12, 24]} />
          <primitive object={m.metal} attach="material" />
        </mesh>
      </group>

      {/* Plaques Plakivoire */}
      <group position={[-2.3, 0, -0.95]} rotation={[0, 0.25, 0]}>
        {plaquesDef.map((pl, i) => (
          <group
            key={i}
            ref={(g) => {
              plaques.current[i] = g
            }}
            position={[i % 2 ? 0.035 : -0.02, 0, i % 2 ? -0.025 : 0.02]}
            rotation={[0, i * 0.03, 0]}
          >
            <RoundedBox args={[1.55, 0.042, 1.0]} radius={0.008} smoothness={2} castShadow>
              <meshStandardMaterial color={pl.c} roughness={0.92} />
            </RoundedBox>
          </group>
        ))}
      </group>
    </>
  )
}

function Seau({ blanc, etiquette, metal }: { blanc: THREE.Material; etiquette: THREE.Material; metal: THREE.Material }) {
  const geo = useMemo(() => {
    // Profil du seau : fond, flanc légèrement conique, nervures sous le bord, bord roulé
    const pts = [
      [0, 0.0],
      [0.34, 0.0],
      [0.355, 0.012],
      [0.385, 0.62],
      [0.392, 0.63],
      [0.392, 0.655],
      [0.386, 0.662],
      [0.396, 0.675],
      [0.396, 0.7],
      [0.388, 0.708],
      [0.0, 0.708],
    ].map(([x, y]) => new THREE.Vector2(x, y))
    const corps = new THREE.LatheGeometry(pts, 96)
    const couvercle = new THREE.CylinderGeometry(0.415, 0.415, 0.05, 96)
    const label = new THREE.CylinderGeometry(0.3845, 0.3605, 0.5, 96, 1, true, Math.PI, Math.PI * 2)
    const anse = new THREE.TorusGeometry(0.395, 0.011, 12, 64, Math.PI)
    return { corps, couvercle, label, anse }
  }, [])
  return (
    <group>
      <mesh geometry={geo.corps} material={blanc} castShadow />
      <mesh geometry={geo.label} material={etiquette} position={[0, 0.33, 0]} />
      <mesh geometry={geo.couvercle} material={blanc} position={[0, 0.735, 0]} castShadow />
      <mesh position={[0, 0.765, 0]}>
        <cylinderGeometry args={[0.36, 0.36, 0.012, 96]} />
        <primitive object={blanc} attach="material" />
      </mesh>
      <mesh geometry={geo.anse} material={metal} position={[0, 0.6, 0]} rotation={[-Math.PI / 2 + 0.25, 0, 0]} />
    </group>
  )
}

export default function SceneMatiere({ focus, actif, calme, centre = false, onPret }: Props) {
  return (
    <Canvas
      frameloop={actif ? 'always' : 'never'}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: false }}
      camera={{ fov: 24, near: 0.1, far: 60, position: [6, 4, 9] }}
      style={{ position: 'absolute', inset: 0 }}
    >
      {/* Studio sur fond sombre : lumière principale chaude en douche, contre-jour orange SIPPEC */}
      <ambientLight intensity={0.12} />
      <directionalLight position={[3.5, 8, 4.5]} intensity={2.3} color="#fff4e8" />
      <directionalLight position={[-6, 3, 2]} intensity={0.4} color="#e9edf0" />
      <directionalLight position={[2.5, 2.2, -6.5]} intensity={3.2} color="#ff6a2a" />
      <directionalLight position={[-5, 1.2, -5]} intensity={1.1} color="#ff9a5c" />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.6} position={[0, 6, 2]} rotation-x={Math.PI / 2} scale={[10, 6, 1]} />
        <Lightformer form="rect" intensity={0.9} position={[-6, 2, 1]} rotation-y={Math.PI / 2} scale={[8, 2.2, 1]} />
        <Lightformer form="rect" intensity={2.2} color="#ff6a2a" position={[5, 1.4, -4]} rotation-y={-Math.PI / 3} scale={[6, 1.6, 1]} />
        <Lightformer form="ring" intensity={1.4} color="#ffb08a" position={[0, 2, -7]} scale={4} />
      </Environment>
      <Nature focus={focus} calme={calme} centre={centre} onPret={onPret} />
      <ContactShadows position={[0, 0, 0]} scale={14} resolution={512} blur={2.2} opacity={0.9} far={3.2} color="#000000" frames={Infinity} />
    </Canvas>
  )
}
