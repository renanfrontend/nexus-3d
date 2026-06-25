import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

export default function HelmetModel() {
  const { scene } = useGLTF('/helmet.glb')
  const ref = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.15
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.15
  })

  return (
    <group ref={ref} scale={1.8} position={[0, -1, -2]}>
      <primitive object={scene} />
    </group>
  )
}

useGLTF.preload('/helmet.glb')
