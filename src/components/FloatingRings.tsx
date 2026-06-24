import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Ring({ radius, tube, color, speed, tilt }: {
  radius: number; tube: number; color: string; speed: number; tilt: [number, number, number]
}) {
  const ref = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.x = tilt[0] + state.clock.elapsedTime * speed
    ref.current.rotation.y = tilt[1] + state.clock.elapsedTime * speed * 0.7
  })

  return (
    <mesh ref={ref} rotation={tilt}>
      <torusGeometry args={[radius, tube, 16, 100]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.6}
        transparent
        opacity={0.25}
        toneMapped={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

export default function FloatingRings() {
  return (
    <group>
      <Ring radius={4} tube={0.02} color="#00c8ff" speed={0.2} tilt={[0.5, 0, 0]} />
      <Ring radius={4.5} tube={0.015} color="#0088ff" speed={-0.15} tilt={[1.2, 0.3, 0]} />
      <Ring radius={5} tube={0.01} color="#00ffaa" speed={0.1} tilt={[0.8, -0.5, 0.3]} />
      <Ring radius={3.5} tube={0.025} color="#8800ff" speed={-0.25} tilt={[-0.3, 0.8, 0]} />
      <Ring radius={5.5} tube={0.008} color="#ff0088" speed={0.08} tilt={[0.2, 1.2, 0.5]} />
    </group>
  )
}
