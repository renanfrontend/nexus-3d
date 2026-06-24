import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function NeuralNetwork() {
  const groupRef = useRef<THREE.Group>(null)
  const linesRef = useRef<THREE.LineSegments>(null)

  const { nodes, lineGeometry } = useMemo(() => {
    const n: THREE.Vector3[] = []
    const layers = [6, 10, 14, 10, 6]
    const layerSpacing = 3

    layers.forEach((count, layerIdx) => {
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2
        const radius = 1.5 + layerIdx * 0.3
        n.push(new THREE.Vector3(
          (layerIdx - 2) * layerSpacing,
          Math.cos(angle) * radius,
          Math.sin(angle) * radius
        ))
      }
    })

    const lp: number[] = []
    const lc: number[] = []
    let offset = 0
    for (let l = 0; l < layers.length - 1; l++) {
      const currentStart = offset
      const nextStart = offset + layers[l]
      for (let i = currentStart; i < currentStart + layers[l]; i++) {
        for (let j = nextStart; j < nextStart + layers[l + 1]; j++) {
          if (Math.random() > 0.4) {
            lp.push(n[i].x, n[i].y, n[i].z, n[j].x, n[j].y, n[j].z)
            const intensity = Math.random() * 0.5 + 0.1
            lc.push(0, intensity * 0.8, intensity, 0, intensity * 0.8, intensity)
          }
        }
      }
      offset += layers[l]
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(lp), 3))
    geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(lc), 3))

    return { nodes: n, lineGeometry: geo }
  }, [])

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.15
    groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.1

    if (linesRef.current) {
      const mat = linesRef.current.material as THREE.LineBasicMaterial
      mat.opacity = 0.3 + Math.sin(state.clock.elapsedTime * 2) * 0.15
    }
  })

  return (
    <group ref={groupRef}>
      {nodes.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial
            color="#00c8ff"
            emissive="#00c8ff"
            emissiveIntensity={1.5}
            toneMapped={false}
          />
        </mesh>
      ))}
      <lineSegments ref={linesRef} geometry={lineGeometry}>
        <lineBasicMaterial vertexColors transparent opacity={0.3} />
      </lineSegments>
    </group>
  )
}
