import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Stars } from '@react-three/drei'
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import * as THREE from 'three'
import ParticleField from './ParticleField'
import NeuralNetwork from './NeuralNetwork'
import HelmetModel from './HelmetModel'
// import FloatingRings from './FloatingRings'
import MatrixRain from './MatrixRain'
import DataStream from './DataStream'
import GridFloor from './GridFloor'

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 2, 12], fov: 60 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.5 }}
      style={{ position: 'fixed', inset: 0 }}
    >
      <color attach="background" args={['#000a00']} />
      <fog attach="fog" args={['#000a00', 15, 50]} />

      <ambientLight intensity={0.15} />
      <pointLight position={[0, 5, 3]} intensity={3} color="#00ff41" />
      <pointLight position={[-5, -3, 5]} intensity={1.5} color="#00ff41" />
      <pointLight position={[5, -3, -5]} intensity={1} color="#00cc33" />
      <pointLight position={[0, 0, 5]} intensity={2} color="#00ff88" />
      <spotLight position={[0, 10, 0]} angle={0.5} penumbra={1} intensity={2} color="#00ff41" />

      <Suspense fallback={null}>
        <HelmetModel />
        {/* <NeuralNetwork /> */}
        {/* <FloatingRings /> */}
        <ParticleField count={6000} />
        <MatrixRain count={2000} />
        <DataStream count={300} />
        <GridFloor />
        <Stars radius={50} depth={80} count={2000} factor={2} saturation={0.2} fade speed={0.3} />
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
          intensity={2}
          luminanceThreshold={0.1}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={new THREE.Vector2(0.0008, 0.0008)}
        />
        <Vignette darkness={0.8} offset={0.3} />
      </EffectComposer>
    </Canvas>
  )
}
