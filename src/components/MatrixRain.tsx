import { useRef, useMemo, useCallback } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const CODE_CHARS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン01{}[];:<>=+-*/&|!~^%$#@ABCDEFGHIJKLMNOPQRSTUVWXYZconstreturntypescriptreactimportvoidnullfunction'

export default function MatrixRain({ count = 1500 }) {
  const ref = useRef<THREE.Points>(null)
  const velocities = useRef<Float32Array>(new Float32Array(count))

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 60
      pos[i * 3 + 1] = Math.random() * 40 - 5
      pos[i * 3 + 2] = (Math.random() - 0.5) * 40 - 5

      const brightness = Math.random()
      if (brightness > 0.92) {
        col[i * 3] = 0.8
        col[i * 3 + 1] = 1.0
        col[i * 3 + 2] = 0.8
      } else {
        col[i * 3] = 0.0
        col[i * 3 + 1] = brightness * 0.8 + 0.2
        col[i * 3 + 2] = brightness * 0.1
      }

      sizes[i] = Math.random() * 0.15 + 0.05
      velocities.current[i] = Math.random() * 0.08 + 0.02
    }

    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3))
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1))
    return geo
  }, [count])

  useFrame(() => {
    if (!ref.current) return
    const pos = ref.current.geometry.attributes.position.array as Float32Array
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] -= velocities.current[i]
      if (pos[i * 3 + 1] < -20) {
        pos[i * 3 + 1] = 20 + Math.random() * 10
        pos[i * 3] = (Math.random() - 0.5) * 60
        pos[i * 3 + 2] = (Math.random() - 0.5) * 40 - 5
      }
    }
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial vertexColors transparent opacity={0.7} size={0.1} sizeAttenuation />
    </points>
  )
}
