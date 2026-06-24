import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function GridFloor() {
  const ref = useRef<THREE.ShaderMaterial>(null)

  useFrame((state) => {
    if (ref.current) {
      ref.current.uniforms.uTime.value = state.clock.elapsedTime
    }
  })

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -5, 0]}>
      <planeGeometry args={[100, 100, 1, 1]} />
      <shaderMaterial
        ref={ref}
        transparent
        uniforms={{
          uTime: { value: 0 },
          uColor: { value: new THREE.Color('#00c8ff') },
        }}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uTime;
          uniform vec3 uColor;
          varying vec2 vUv;

          void main() {
            vec2 grid = abs(fract(vUv * 40.0 - 0.5) - 0.5) / fwidth(vUv * 40.0);
            float line = min(grid.x, grid.y);
            float gridAlpha = 1.0 - min(line, 1.0);

            float dist = distance(vUv, vec2(0.5));
            float fade = 1.0 - smoothstep(0.0, 0.5, dist);

            float pulse = sin(dist * 20.0 - uTime * 2.0) * 0.5 + 0.5;

            float alpha = gridAlpha * fade * 0.15 * (0.5 + pulse * 0.5);
            gl_FragColor = vec4(uColor, alpha);
          }
        `}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}
