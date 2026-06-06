import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import type { Group } from 'three'
import * as THREE from 'three'

function StadiumShape() {
  const groupRef = useRef<Group>(null)

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.06
  })

  const mat = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: '#7c3aed',
      metalness: 0.25,
      roughness: 0.6,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: true,
    }),
    []
  )

  const fieldMat = useMemo(
    () => new THREE.MeshStandardMaterial({
      color: '#16a34a',
      roughness: 0.9,
      transparent: true,
      opacity: 0.3,
      depthWrite: true,
    }),
    []
  )

  return (
    <Float speed={0.6} rotationIntensity={0.03} floatIntensity={0.1}>
      <group ref={groupRef} rotation={[-0.55, 0, 0]}>
        {/* Bowl — single open cylinder tilted to show interior */}
        <mesh material={mat}>
          <cylinderGeometry args={[2.8, 2, 1.6, 48, 1, true]} />
        </mesh>

        {/* Rim ring */}
        <mesh position={[0, 0.8, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.8, 0.04, 4, 48]} />
          <meshStandardMaterial color="#a855f7" transparent opacity={0.3} depthWrite />
        </mesh>

        {/* Field floor */}
        <mesh position={[0, -0.79, 0]} rotation={[-Math.PI / 2, 0, 0]} material={fieldMat}>
          <circleGeometry args={[1.95, 48]} />
        </mesh>

        {/* 5 yard lines */}
        {[-0.8, -0.4, 0, 0.4, 0.8].map((x, i) => (
          <mesh key={i} position={[x, -0.78, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.015, 3.5]} />
            <meshBasicMaterial color="#fff" transparent opacity={0.2} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
        ))}

        {/* 4 light posts — simple cylinders + small box */}
        {[0, Math.PI / 2, Math.PI, Math.PI * 1.5].map((a, i) => (
          <group key={i} position={[Math.cos(a) * 3, 0, Math.sin(a) * 3]}>
            <mesh>
              <cylinderGeometry args={[0.03, 0.03, 2.5, 4]} />
              <meshStandardMaterial color="#d4d4d8" transparent opacity={0.3} depthWrite />
            </mesh>
            <mesh position={[0, 1.25, 0]}>
              <boxGeometry args={[0.2, 0.04, 0.08]} />
              <meshStandardMaterial color="#fef9c3" transparent opacity={0.3} depthWrite />
            </mesh>
          </group>
        ))}
      </group>
    </Float>
  )
}

export default function StadiumBowl3D({ className = '' }: { className?: string }) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced) return null

  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 3, 6], fov: 35 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[4, 8, 4]} intensity={0.6} color="#faf5ff" />
        <directionalLight position={[-3, 2, 5]} intensity={0.2} color="#a855f7" />
        <StadiumShape />
      </Canvas>
    </div>
  )
}
