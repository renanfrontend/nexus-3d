import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function DataStream({ count = 200 }) {
  const ref = useRef<THREE.Points>(null)

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 * 5
      const radius = 6 + Math.sin(i * 0.1) * 2
      pos[i * 3] = Math.cos(angle) * radius
      pos[i * 3 + 1] = (i / count) * 20 - 10
      pos[i * 3 + 2] = Math.sin(angle) * radius
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return geo
  }, [count])

  useFrame((state) => {
    if (!ref.current) return
    const pos = ref.current.geometry.attributes.position.array as Float32Array
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] += 0.05
      if (pos[i * 3 + 1] > 10) pos[i * 3 + 1] = -10
    }
    ref.current.geometry.attributes.position.needsUpdate = true
    ref.current.rotation.y = state.clock.elapsedTime * 0.05
  })

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial color="#00ff41" size={0.12} transparent opacity={0.4} sizeAttenuation />
    </points>
  )
}
