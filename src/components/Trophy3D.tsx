import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import type { Group } from 'three'
import * as THREE from 'three'

function TrophyShape() {
  const groupRef = useRef<Group>(null)

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.1
  })

  // Cup — simple lathe profile
  const cupGeo = useMemo(() => {
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.35, -0.5),
      new THREE.Vector2(0.55, -0.25),
      new THREE.Vector2(0.72, 0.1),
      new THREE.Vector2(0.85, 0.45),
      new THREE.Vector2(0.92, 0.75),
      new THREE.Vector2(0.93, 0.88),
    ]
    return new THREE.LatheGeometry(pts, 24)
  }, [])

  // Stem — thin cylinder
  const stemGeo = useMemo(
    () => new THREE.CylinderGeometry(0.08, 0.1, 0.5, 8),
    []
  )

  // Base — wider cylinder
  const baseGeo = useMemo(
    () => new THREE.CylinderGeometry(0.5, 0.55, 0.3, 16),
    []
  )

  const goldMat = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: '#fbbf24',
      metalness: 0.85,
      roughness: 0.15,
      transparent: true,
      opacity: 0.3,
      depthWrite: true,
    }),
    []
  )

  const baseMat = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: '#292524',
      metalness: 0.3,
      roughness: 0.5,
      transparent: true,
      opacity: 0.4,
      depthWrite: true,
    }),
    []
  )

  // Handles as tube geometry
  const handleGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.88, 0.55, 0),
      new THREE.Vector3(1.1, 0.3, 0),
      new THREE.Vector3(1.12, 0, 0),
      new THREE.Vector3(0.95, -0.2, 0),
      new THREE.Vector3(0.55, -0.35, 0),
    ])
    return new THREE.TubeGeometry(curve, 16, 0.03, 5, false)
  }, [])

  return (
    <Float speed={0.7} rotationIntensity={0.04} floatIntensity={0.12}>
      <group ref={groupRef} position={[0, 0.2, 0]}>
        <mesh geometry={cupGeo} material={goldMat} />
        <mesh geometry={stemGeo} material={goldMat} position={[0, -0.75, 0]} />
        <mesh geometry={baseGeo} material={baseMat} position={[0, -1.15, 0]} />
        <mesh geometry={handleGeo} material={goldMat} />
        <mesh geometry={handleGeo} material={goldMat} scale={[-1, 1, 1]} />
      </group>
    </Float>
  )
}

export default function Trophy3D({ className = '' }: { className?: string }) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced) return null

  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 38 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 5, 5]} intensity={0.8} color="#fef3c7" />
        <directionalLight position={[-2, -1, 3]} intensity={0.15} color="#c084fc" />
        <TrophyShape />
      </Canvas>
    </div>
  )
}
