'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { TUBES, type TubeDef } from './tubes'

/** Assez long pour que l'autre bout ne soit jamais dans le champ */
const LONGUEUR = 60
/** Le marquage ne couvre que la partie visible (texture de 4 096 px) */
const LONGUEUR_MARQUAGE = 22
const DUREE = 2.4
const DEPART = 16

const easeOut = (t: number) => 1 - Math.pow(1 - t, 4)

/** Texture du marquage : le texte court le long du tube (axe v de la géométrie) */
function textureMarquage(texte: string) {
  const c = document.createElement('canvas')
  c.width = 256
  c.height = 4096
  const ctx = c.getContext('2d')!
  ctx.clearRect(0, 0, c.width, c.height)
  ctx.save()
  // Le haut de la texture correspond à l'extrémité ouverte : le texte part de là et se lit vers la droite
  ctx.translate(128, 0)
  ctx.rotate(Math.PI / 2)
  ctx.fillStyle = 'rgba(18, 24, 30, 0.88)'
  ctx.font = '600 26px "Noto Sans", Arial, sans-serif'
  ctx.textBaseline = 'middle'
  let x = 60
  while (x < c.height) {
    ctx.fillText(texte, x, 0)
    x += ctx.measureText(texte).width + 140
  }
  ctx.restore()
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}

/** Texture des bandes de repérage (PEHD : bandes bleues = eau potable) */
function textureBandes(fond: string, bande: string) {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 8
  const ctx = c.getContext('2d')!
  ctx.fillStyle = fond
  ctx.fillRect(0, 0, 512, 8)
  ctx.fillStyle = bande
  for (const u of [0.08, 0.41, 0.74]) ctx.fillRect(u * 512, 0, 22, 8)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

function Tube({ def, texte, reduit }: { def: TubeDef; texte: string; reduit: boolean }) {
  const groupe = useRef<THREE.Group>(null)
  const r = def.d / 200
  const ri = (def.d - 2 * def.e) / 200

  const { carte, marque } = useMemo(() => {
    return {
      carte: def.bandes ? textureBandes(def.couleur, def.bandes) : null,
      marque: def.marquage ? textureMarquage(texte) : null,
    }
  }, [def, texte])

  useFrame(({ clock }) => {
    if (!groupe.current) return
    const t = reduit ? 1 : Math.min(1, Math.max(0, (clock.elapsedTime - def.delai) / DUREE))
    groupe.current.position.x = def.x + (1 - easeOut(t)) * DEPART
  })

  return (
    <group ref={groupe} position={[def.x + (reduit ? 0 : DEPART), def.y, def.z]}>
      {/* Le tube est couché selon X, son extrémité ouverte à gauche */}
      {/* Rotation de +90° sur Z : l'axe Y du cylindre devient -X, l'extrémité ouverte est à l'origine */}
      <group rotation={[0, 0, Math.PI / 2]}>
        <mesh position={[0, -LONGUEUR / 2, 0]} castShadow>
          <cylinderGeometry args={[r, r, LONGUEUR, 96, 1, true]} />
          <meshPhysicalMaterial
            color={carte ? '#ffffff' : def.couleur}
            map={carte}
            roughness={0.36}
            clearcoat={0.35}
            clearcoatRoughness={0.4}
          />
        </mesh>
        <mesh position={[0, -LONGUEUR / 2, 0]}>
          <cylinderGeometry args={[ri, ri, LONGUEUR, 96, 1, true]} />
          <meshStandardMaterial color={def.interieur} roughness={0.6} side={THREE.BackSide} />
        </mesh>
        {/* Tranche visible : l'épaisseur réelle de la paroi */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.0005, 0]}>
          <ringGeometry args={[ri, r, 96]} />
          <meshStandardMaterial color={def.couleur} roughness={0.55} side={THREE.DoubleSide} />
        </mesh>
        {marque && (
          <mesh position={[0, -LONGUEUR_MARQUAGE / 2, 0]} rotation={[0, 0.35 - Math.PI, 0]}>
            <cylinderGeometry args={[r * 1.002, r * 1.002, LONGUEUR_MARQUAGE, 96, 1, true]} />
            <meshStandardMaterial map={marque} transparent roughness={0.5} depthWrite={false} />
          </mesh>
        )}
      </group>
    </group>
  )
}

function Environnement() {
  const { gl, scene } = useThree()
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl)
    const env = pm.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env
    return () => {
      env.dispose()
      pm.dispose()
    }
  }, [gl, scene])
  return null
}

/** Cadrage : les quatre tubes doivent tenir en hauteur, du forage (en haut, au fond) au PPR (en bas, devant) */
function Cadrage() {
  const { camera, size } = useThree()
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera
    cam.fov = size.width / size.height >= 2 ? 29 : 38
    cam.updateProjectionMatrix()
    cam.lookAt(0.6, -0.05, 0)
  }, [camera, size])
  return null
}

export default function TubeScene({ texte, reduit, onPret }: { texte: string; reduit: boolean; onPret: () => void }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [-3.2, 1.1, 9.5], fov: 29 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ camera }) => {
        camera.lookAt(0.6, -0.05, 0)
        onPret()
      }}
      aria-hidden="true"
    >
      <Environnement />
      <Cadrage />
      <ambientLight intensity={0.35} />
      <directionalLight position={[-6, 8, 6]} intensity={1.6} />
      <directionalLight position={[6, -2, 4]} intensity={0.4} color="#cfe9f7" />
      {TUBES.map((t) => (
        <Tube key={t.id} def={t} texte={texte} reduit={reduit} />
      ))}
    </Canvas>
  )
}
