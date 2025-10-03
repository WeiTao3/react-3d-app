import { useRef } from 'react'
import useStore from './store'

export default function DraggableObject({ object }) {
  const meshRef = useRef()
  const { 
    selectObject, setSelectedObjectRef, 
    selectedObject, 
    isTransformMode, 
    setOrbitEnabled, 
    updateObjectPosition 
  } = useStore()
  
  const isSelected = selectedObject === object.id

  const handlePointerOver = () => {
    document.body.style.cursor = 'pointer'
  }

  const handlePointerOut = () => {
    document.body.style.cursor = 'auto'
  }

  const renderGeometry = () => {
    switch (object.type) {
      case 'box':
        return <boxGeometry args={[1, 1, 1]} />
      case 'sphere':
        return <sphereGeometry args={[0.5, 32, 32]} />
      case 'cylinder':
        return <cylinderGeometry args={[0.5, 0.5, 1, 32]} />
      default:
        return <boxGeometry args={[1, 1, 1]} />
    }
  }

  const meshElement = (
    <mesh
      ref={meshRef}
      position={object.position}
      rotation={object.rotation}
      scale={object.scale}
      onPointerDown={(e) => { e.stopPropagation(); selectObject(object.id); setSelectedObjectRef(meshRef.current) }}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      castShadow
      receiveShadow
    >
      {renderGeometry()}
      <meshStandardMaterial
        color={object.material.color}
        metalness={object.material.metalness}
        roughness={object.material.roughness}
        transparent={isSelected}
        opacity={isSelected ? 0.8 : 1}
      />
    </mesh>
  )
  return meshElement
}
