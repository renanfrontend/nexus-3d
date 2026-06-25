import Scene from './components/Scene'
import HUD from './components/HUD'
import CustomCursor from './components/CustomCursor'
import MatrixRainCanvas from './components/MatrixRainCanvas'

export default function App() {
  return (
    <>
      <Scene />
      <MatrixRainCanvas />
      <HUD />
      <CustomCursor />
    </>
  )
}
