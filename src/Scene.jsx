import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Suspense } from 'react'
import SceneContent from './SceneContent'
import useStore from './store'
import './Scene.css'

export default function Scene() {
  const { orbitEnabled } = useStore()
  return (
    <div className="scene-container">
      <Canvas
        camera={{ position: [5, 5, 5], fov: 50 }}
        shadows
        gl={{ antialias: true }}
        onPointerMissed={() => {
          const { deselectObject } = require('./store').default.getState()
          deselectObject()
        }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <directionalLight
            position={[10, 10, 5]}
            intensity={1}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          
          <SceneContent />
          
          <OrbitControls
            makeDefault
            enabled={orbitEnabled}
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            enableDamping={true}
            dampingFactor={0.05}
            screenSpacePanning={false}
            minDistance={2}
            maxDistance={20}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
