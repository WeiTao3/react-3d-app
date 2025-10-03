# React 3D App

A modern React application built with Three.js (via React Three Fiber) featuring interactive 3D scenes with drag-and-drop functionality, material controls, and mobile-friendly interactions.

## Features

- **3D Scene Rendering**: Built with React Three Fiber for smooth 3D graphics
- **Drag & Drop**: Transform objects in 3D space with visual gizmos
- **Material Controls**: Real-time material and color customization via UI panel
- **State Management**: Zustand for efficient state management
- **Mobile Support**: Touch-friendly controls for mobile devices
- **Responsive Design**: Adapts to different screen sizes

## Tech Stack

- **React 18** - UI framework
- **Three.js** - 3D graphics library
- **React Three Fiber** - React renderer for Three.js
- **React Three Drei** - Useful helpers for React Three Fiber
- **Zustand** - Lightweight state management
- **Vite** - Fast build tool and dev server

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd react-3D-App
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

### Basic Controls

- **Mouse/Touch Orbit**: Click and drag to orbit around the scene
- **Zoom**: Scroll wheel or pinch gesture on mobile
- **Pan**: Right-click and drag (desktop) or two-finger drag (mobile)

### Object Interaction

1. **Select Object**: Click/tap on any 3D object to select it
2. **Transform Mode**: Toggle the "Transform Mode" button in the control panel
3. **Move Object**: When in transform mode, drag the colored axis handles to move the selected object
4. **Deselect**: Click on empty space to deselect objects

### UI Panel Controls

The right-side control panel provides:

- **Object List**: View all objects in the scene with selection indicators
- **Add Objects**: Create new boxes, spheres, or cylinders
- **Material Properties**: 
  - Color picker with predefined palette
  - Metalness slider (0-1)
  - Roughness slider (0-1)
- **Transform Mode Toggle**: Enable/disable object transformation

### Mobile Usage

The app is fully optimized for mobile devices:

- Touch gestures for orbit, zoom, and pan
- Tap to select objects
- Responsive UI panel that adapts to screen size
- Touch-friendly button sizes and controls

## Project Structure

```
src/
├── App.jsx              # Main app component
├── App.css              # Global styles
├── Scene.jsx            # 3D scene container
├── Scene.css            # Scene-specific styles
├── SceneContent.jsx     # 3D scene content and lighting
├── DraggableObject.jsx  # Individual 3D objects
├── ControlPanel.jsx     # UI control panel
├── ControlPanel.css     # Panel styling
├── store.js             # Zustand state management
└── main.jsx             # App entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Customization

### Adding New Object Types

1. Update the `renderGeometry()` function in `DraggableObject.jsx`
2. Add the new type to the `addNewObject` function in `ControlPanel.jsx`

### Modifying Materials

Edit the default material properties in `store.js` or add new material types in the control panel.

### Styling

- Global styles: `src/App.css`
- Scene styles: `src/Scene.css`  
- Control panel: `src/ControlPanel.css`

## Performance Tips

- The app uses React Three Fiber's automatic optimization
- Objects are rendered efficiently with proper key props
- State updates are optimized with Zustand's selective subscriptions

## Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari (with some WebGL limitations)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Troubleshooting

### Common Issues

1. **Objects not moving**: Ensure Transform Mode is enabled
2. **Performance issues**: Reduce the number of objects or simplify geometries
3. **Mobile touch not working**: Check browser compatibility and enable touch events

### Getting Help

If you encounter issues:
1. Check the browser console for errors
2. Ensure all dependencies are installed correctly
3. Try clearing browser cache
4. Verify Node.js version compatibility