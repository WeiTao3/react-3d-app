import { TransformControls } from '@react-three/drei'
import useStore from './store'
import DraggableObject from './DraggableObject'

export default function SceneContent() {
  const { objects, selectedObject, isTransformMode, selectedObjectRef, setOrbitEnabled, updateObjectPosition } = useStore()

  return (
    <>
      {/* Ground plane */}
      <mesh receiveShadow position={[0, -2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#f0f0f0" />
      </mesh>

      {/* Render all objects */}
      {objects.map((object) => (
        <DraggableObject key={object.id} object={object} />
      ))}

      {/* Single TransformControls attached to selected mesh */}
      {selectedObject && isTransformMode && selectedObjectRef && (
        <TransformControls
          object={selectedObjectRef}
          mode="translate"
          onDraggingChanged={(e) => setOrbitEnabled(!e.value)}
          onObjectChange={(e) => {
            const obj = objects.find(o => o.id === selectedObject)
            if (obj && selectedObjectRef) {
              updateObjectPosition(selectedObject, selectedObjectRef.position.toArray())
            }
          }}
        />
      )}
    </>
  )
}
