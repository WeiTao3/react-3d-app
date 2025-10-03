import { create } from 'zustand'

const useStore = create((set, get) => ({
  // 3D Objects state
  objects: [
    {
      id: 'box-1',
      type: 'box',
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      material: {
        color: '#ff6b6b',
        metalness: 0.1,
        roughness: 0.2
      }
    },
    {
      id: 'sphere-1',
      type: 'sphere',
      position: [2, 0, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      material: {
        color: '#4ecdc4',
        metalness: 0.3,
        roughness: 0.1
      }
    }
  ],
  
  // UI state
  selectedObject: null,
  isTransformMode: false,
  orbitEnabled: true,
  selectedObjectRef: null,
  
  // Actions
  selectObject: (objectId) => set({ selectedObject: objectId }),
  deselectObject: () => set({ selectedObject: null, selectedObjectRef: null }),
  setOrbitEnabled: (enabled) => set({ orbitEnabled: enabled }),
  setSelectedObjectRef: (ref) => set({ selectedObjectRef: ref }),
  
  updateObjectPosition: (objectId, position) => set((state) => ({
    objects: state.objects.map(obj => 
      obj.id === objectId ? { ...obj, position } : obj
    )
  })),
  
  updateObjectRotation: (objectId, rotation) => set((state) => ({
    objects: state.objects.map(obj => 
      obj.id === objectId ? { ...obj, rotation } : obj
    )
  })),
  
  updateObjectScale: (objectId, scale) => set((state) => ({
    objects: state.objects.map(obj => 
      obj.id === objectId ? { ...obj, scale } : obj
    )
  })),
  
  updateObjectMaterial: (objectId, material) => set((state) => ({
    objects: state.objects.map(obj => 
      obj.id === objectId ? { ...obj, material: { ...obj.material, ...material } } : obj
    )
  })),
  
  toggleTransformMode: () => set((state) => ({ isTransformMode: !state.isTransformMode })),
  
  addObject: (object) => set((state) => ({
    objects: [...state.objects, object]
  })),
  
  removeObject: (objectId) => set((state) => ({
    objects: state.objects.filter(obj => obj.id !== objectId),
    selectedObject: state.selectedObject === objectId ? null : state.selectedObject
  }))
}))

export default useStore
