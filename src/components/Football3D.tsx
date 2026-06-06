import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import type { Group } from 'three'
import * as THREE from 'three'

function FootballShape() {
  const groupRef = useRef<Group>(null)

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.15
    groupRef.current.rotation.z = -Math.PI / 6 + Math.sin(state.clock.elapsedTime * 0.1) * 0.05
  })

  // Football body — lathe with pointed ends
  const bodyGeo = useMemo(() => {
    const pts: THREE.Vector2[] = []
    for (let i = 0; i <= 32; i++) {
      const t = i / 32
      const r = Math.pow(Math.sin(t * Math.PI), 0.7) * 0.85
      pts.push(new THREE.Vector2(r, (t - 0.5) * 3.2))
    }
    return new THREE.LatheGeometry(pts, 24)
  }, [])

  const bodyMat = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: '#7c3aed',
      metalness: 0.25,
      roughness: 0.6,
      transparent: true,
      opacity: 0.3,
      depthWrite: true,
    }),
    []
  )

  const laceMat = useMemo(
    () => new THREE.MeshStandardMaterial({
      color: '#e9d5ff',
      transparent: true,
      opacity: 0.5,
      depthWrite: true,
    }),
    []
  )

  // Lace strip — single tube along the top
  const laceGeo = useMemo(() => {
    const pts = Array.from({ length: 12 }, (_, j) => {
      const t = 0.28 + (j / 11) * 0.44
      const r = Math.pow(Math.sin(t * Math.PI), 0.7) * 0.87
      return new THREE.Vector3(0, (t - 0.5) * 3.2, r)
    })
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, 0.016, 4, false)
  }, [])

  // Cross laces
  const lacePositions = useMemo(() =>
    Array.from({ length: 7 }, (_, i) => {
      const t = 0.33 + (i / 6) * 0.34
      const r = Math.pow(Math.sin(t * Math.PI), 0.7) * 0.88
      return { y: (t - 0.5) * 3.2, z: r }
    }),
  [])

  return (
    <Float speed={0.8} rotationIntensity={0.06} floatIntensity={0.15}>
      <group ref={groupRef}>
        <mesh geometry={bodyGeo} material={bodyMat} />
        <mesh geometry={laceGeo} material={laceMat} />
        {lacePositions.map((p, i) => (
          <mesh key={i} position={[0, p.y, p.z]}>
            <boxGeometry args={[0.16, 0.014, 0.01]} />
            <meshStandardMaterial color="#e9d5ff" transparent opacity={0.5} depthWrite />
          </mesh>
        ))}
      </group>
    </Float>
  )
}

export default function Football3D({ className = '' }: { className?: string }) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced) return null

  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 0.5, 5.5], fov: 38 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[4, 4, 6]} intensity={0.7} color="#faf5ff" />
        <directionalLight position={[-3, -1, 3]} intensity={0.2} color="#c084fc" />
        <FootballShape />
      </Canvas>
    </div>
  )
}
