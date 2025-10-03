import { useState } from 'react'
import useStore from './store'
import './ControlPanel.css'

export default function ControlPanel() {
  const { 
    objects, 
    selectedObject, 
    isTransformMode,
    selectObject,
    toggleTransformMode,
    updateObjectMaterial,
    addObject,
    removeObject
  } = useStore()
  
  const [showAddMenu, setShowAddMenu] = useState(false)

  const selectedObjectData = objects.find(obj => obj.id === selectedObject)

  const handleColorChange = (color) => {
    if (selectedObject) {
      updateObjectMaterial(selectedObject, { color })
    }
  }

  const handleMetalnessChange = (metalness) => {
    if (selectedObject) {
      updateObjectMaterial(selectedObject, { metalness: parseFloat(metalness) })
    }
  }

  const handleRoughnessChange = (roughness) => {
    if (selectedObject) {
      updateObjectMaterial(selectedObject, { roughness: parseFloat(roughness) })
    }
  }

  const addNewObject = (type) => {
    const newObject = {
      id: `${type}-${Date.now()}`,
      type,
      position: [Math.random() * 4 - 2, 0, Math.random() * 4 - 2],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      material: {
        color: `#${Math.floor(Math.random()*16777215).toString(16)}`,
        metalness: 0.1,
        roughness: 0.2
      }
    }
    addObject(newObject)
    setShowAddMenu(false)
  }

  const predefinedColors = [
    '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', 
    '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd'
  ]

  return (
    <div className="control-panel">
      <div className="panel-header">
        <h3>3D Scene Controls</h3>
        <button 
          className={`transform-btn ${isTransformMode ? 'active' : ''}`}
          onClick={toggleTransformMode}
        >
          {isTransformMode ? 'Exit Transform' : 'Transform Mode'}
        </button>
      </div>

      <div className="objects-list">
        <h4>Objects ({objects.length})</h4>
        {objects.map((obj) => (
          <div 
            key={obj.id} 
            className={`object-item ${selectedObject === obj.id ? 'selected' : ''}`}
            onClick={() => selectObject(obj.id)}
          >
            <span>{obj.type} - {obj.id}</span>
            <button 
              className="remove-btn"
              onClick={(e) => {
                e.stopPropagation()
                removeObject(obj.id)
              }}
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <div className="add-objects">
        <button 
          className="add-btn"
          onClick={() => setShowAddMenu(!showAddMenu)}
        >
          + Add Object
        </button>
        {showAddMenu && (
          <div className="add-menu">
            <button onClick={() => addNewObject('box')}>Box</button>
            <button onClick={() => addNewObject('sphere')}>Sphere</button>
            <button onClick={() => addNewObject('cylinder')}>Cylinder</button>
          </div>
        )}
      </div>

      {selectedObjectData && (
        <div className="material-controls">
          <h4>Material Properties</h4>
          
          <div className="control-group">
            <label>Color</label>
            <div className="color-palette">
              {predefinedColors.map((color) => (
                <button
                  key={color}
                  className={`color-btn ${selectedObjectData.material.color === color ? 'active' : ''}`}
                  style={{ backgroundColor: color }}
                  onClick={() => handleColorChange(color)}
                />
              ))}
            </div>
            <input
              type="color"
              value={selectedObjectData.material.color}
              onChange={(e) => handleColorChange(e.target.value)}
            />
          </div>

          <div className="control-group">
            <label>Metalness: {selectedObjectData.material.metalness}</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={selectedObjectData.material.metalness}
              onChange={(e) => handleMetalnessChange(e.target.value)}
            />
          </div>

          <div className="control-group">
            <label>Roughness: {selectedObjectData.material.roughness}</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={selectedObjectData.material.roughness}
              onChange={(e) => handleRoughnessChange(e.target.value)}
            />
          </div>
        </div>
      )}

      <div className="instructions">
        <h4>Controls</h4>
        <ul>
          <li>Mouse: Orbit around scene</li>
          <li>Scroll: Zoom in/out</li>
          <li>Click: Select object</li>
          <li>Transform Mode: Move objects</li>
          <li>Touch: Works on mobile</li>
        </ul>
      </div>
    </div>
  )
}
