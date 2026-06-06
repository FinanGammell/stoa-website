import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import type { Group } from 'three'
import * as THREE from 'three'

function TickerShape() {
  const groupRef = useRef<Group>(null)

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y = -0.25 + Math.sin(state.clock.elapsedTime * 0.08) * 0.06
    groupRef.current.rotation.x = -0.1 + Math.sin(state.clock.elapsedTime * 0.06) * 0.02
  })

  const data = useMemo(() => [
    0, 0.1, 0.15, 0.08, 0.22, 0.35, 0.28, 0.45, 0.4, 0.55,
    0.5, 0.48, 0.62, 0.7, 0.65, 0.78, 0.82, 0.72, 0.88, 0.92,
    0.86, 0.95, 1.0, 0.96, 1.05, 1.1, 1.06, 1.18, 1.25, 1.3,
  ], [])

  const panelMat = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: '#18181b',
      metalness: 0.3,
      roughness: 0.6,
      transparent: true,
      opacity: 0.5,
      depthWrite: true,
    }),
    []
  )

  const frameMat = useMemo(
    () => new THREE.MeshStandardMaterial({
      color: '#7c3aed',
      metalness: 0.5,
      roughness: 0.4,
      transparent: true,
      opacity: 0.4,
      depthWrite: true,
    }),
    []
  )

  // Chart as single tube
  const chartGeo = useMemo(() => {
    const pts = data.map((v, i) => new THREE.Vector3(
      -1.7 + (i / (data.length - 1)) * 3.4,
      -0.7 + v * 1.4,
      0.05
    ))
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 50, 0.02, 4, false)
  }, [data])

  // Volume bars — pre-computed heights
  const bars = useMemo(() =>
    [0.3, 0.5, 0.2, 0.7, 0.4, 0.6, 0.35, 0.8, 0.45, 0.55,
     0.3, 0.65, 0.5, 0.75, 0.4, 0.85, 0.6, 0.7, 0.9, 0.95]
    .map((v, i) => ({ x: -1.5 + (i / 19) * 3, h: 0.05 + v * 0.2 })),
  [])

  return (
    <Float speed={0.5} rotationIntensity={0.02} floatIntensity={0.08}>
      <group ref={groupRef}>
        {/* Panel */}
        <mesh material={panelMat}>
          <boxGeometry args={[4, 2.4, 0.05]} />
        </mesh>

        {/* Frame — 4 edges */}
        {[
          [0, 1.21, 4.02, 0.02],
          [0, -1.21, 4.02, 0.02],
        ].map(([x, y, w, h], i) => (
          <mesh key={`h-${i}`} position={[x, y, 0.04]} material={frameMat}>
            <boxGeometry args={[w, h, 0.06]} />
          </mesh>
        ))}
        {[
          [-2.01, 0, 0.02, 2.42],
          [2.01, 0, 0.02, 2.42],
        ].map(([x, y, w, h], i) => (
          <mesh key={`v-${i}`} position={[x, y, 0.04]} material={frameMat}>
            <boxGeometry args={[w, h, 0.06]} />
          </mesh>
        ))}

        {/* Chart line */}
        <mesh geometry={chartGeo}>
          <meshStandardMaterial color="#a855f7" transparent opacity={0.65} depthWrite />
        </mesh>

        {/* End dot */}
        <mesh position={[1.7, -0.7 + data[data.length - 1] * 1.4, 0.07]}>
          <sphereGeometry args={[0.045, 8, 8]} />
          <meshStandardMaterial color="#c084fc" emissive="#a855f7" emissiveIntensity={0.4} transparent opacity={0.7} depthWrite />
        </mesh>

        {/* Volume bars */}
        {bars.map((b, i) => (
          <mesh key={i} position={[b.x, -0.95 + b.h / 2, 0.04]}>
            <boxGeometry args={[0.09, b.h, 0.01]} />
            <meshStandardMaterial color="#5b21b6" transparent opacity={0.3} depthWrite />
          </mesh>
        ))}
      </group>
    </Float>
  )
}

export default function Ticker3D({ className = '' }: { className?: string }) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced) return null

  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 38 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[3, 3, 5]} intensity={0.5} color="#faf5ff" />
        <directionalLight position={[-2, 1, 3]} intensity={0.15} color="#a855f7" />
        <TickerShape />
      </Canvas>
    </div>
  )
}
