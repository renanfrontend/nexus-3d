import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Stars } from '@react-three/drei'
import { EffectComposer, Bloom, ChromaticAberration, Vignette, Noise } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import * as THREE from 'three'
import ParticleField from './ParticleField'
import NeuralNetwork from './NeuralNetwork'
import HolographicSphere from './HolographicSphere'
import FloatingRings from './FloatingRings'
import DataStream from './DataStream'
import GridFloor from './GridFloor'

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 2, 12], fov: 60 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}
      style={{ position: 'fixed', inset: 0 }}
    >
      <color attach="background" args={['#000008']} />
      <fog attach="fog" args={['#000008', 15, 45]} />

      <ambientLight intensity={0.1} />
      <pointLight position={[0, 5, 0]} intensity={2} color="#00c8ff" />
      <pointLight position={[-5, -3, 5]} intensity={1} color="#8800ff" />
      <pointLight position={[5, -3, -5]} intensity={1} color="#00ffaa" />

      <Suspense fallback={null}>
        <NeuralNetwork />
        <HolographicSphere />
        <FloatingRings />
        <ParticleField count={8000} />
        <DataStream count={300} />
        <GridFloor />
        <Stars radius={50} depth={80} count={3000} factor={3} saturation={0.5} fade speed={0.5} />
        <Environment preset="night" />
      </Suspense>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.3}
        maxPolarAngle={Math.PI / 1.5}
        minPolarAngle={Math.PI / 3}
      />

      <EffectComposer>
        <Bloom
          intensity={1.5}
          luminanceThreshold={0.1}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={new THREE.Vector2(0.0005, 0.0005)}
        />
        <Vignette darkness={0.7} offset={0.3} />
        <Noise opacity={0.03} blendFunction={BlendFunction.OVERLAY} />
      </EffectComposer>
    </Canvas>
  )
}
