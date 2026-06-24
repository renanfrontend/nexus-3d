import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Sphere } from '@react-three/drei'
import * as THREE from 'three'

export default function HolographicSphere() {
  const meshRef = useRef<THREE.Mesh>(null)
  const wireRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.1
    }
    if (wireRef.current) {
      wireRef.current.rotation.y = -state.clock.elapsedTime * 0.2
      wireRef.current.rotation.x = state.clock.elapsedTime * 0.15
    }
  })

  return (
    <group position={[0, 0, 0]}>
      <Sphere ref={meshRef} args={[2, 64, 64]}>
        <MeshDistortMaterial
          color="#001830"
          emissive="#004060"
          emissiveIntensity={0.5}
          roughness={0.1}
          metalness={0.9}
          distort={0.3}
          speed={2}
          transparent
          opacity={0.7}
        />
      </Sphere>
      <Sphere ref={wireRef} args={[2.2, 32, 32]}>
        <meshStandardMaterial
          color="#00c8ff"
          emissive="#00c8ff"
          emissiveIntensity={0.8}
          wireframe
          transparent
          opacity={0.15}
          toneMapped={false}
        />
      </Sphere>
      <Sphere args={[2.5, 16, 16]}>
        <meshStandardMaterial
          color="#00c8ff"
          emissive="#00c8ff"
          emissiveIntensity={0.3}
          wireframe
          transparent
          opacity={0.05}
          toneMapped={false}
        />
      </Sphere>
    </group>
  )
}
