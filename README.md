# 🍎 Interactive MacBook Pro Experience

A stunning, interactive 3D MacBook Pro showcase built with React, Three.js, and modern web technologies. This project demonstrates advanced 3D web development skills with smooth animations, responsive design, and engaging user interactions.

![MacBook Pro Demo](https://img.shields.io/badge/Demo-Live-brightgreen)
![React](https://img.shields.io/badge/React-19.1.0-61DAFB?logo=react)
![Three.js](https://img.shields.io/badge/Three.js-0.178.0-black?logo=three.js)
![Vite](https://img.shields.io/badge/Vite-7.1.7-646CFF?logo=vite)

## ✨ Features

### 🎮 Interactive Elements
- **Mouse Tracking**: MacBook follows cursor movement for immersive interaction
- **Scroll Animation**: Screen opens/closes based on scroll position
- **Hover Effects**: Dynamic scaling and visual feedback on hover
- **Click Interactions**: Responsive touch/click animations

### 🎨 Visual Excellence  
- **3D MacBook Model**: High-quality GLB model with realistic materials
- **Dynamic Lighting**: Multiple light sources with ambient and directional lighting
- **Particle System**: Floating particles for atmospheric effect
- **Starfield Background**: Animated star field for depth
- **Glassmorphism UI**: Modern glass-effect interface elements

### 🎭 Advanced Animations
- **Smooth Interpolation**: Buttery smooth animations using lerp
- **Floating Animation**: Gentle floating motion using sine waves
- **Text Animations**: Staggered entrance animations for text elements
- **Gradient Animations**: Dynamic color shifting backgrounds
- **Loading Screen**: Professional loading experience with Apple logo

### 📱 Modern Design
- **Responsive Layout**: Works perfectly on all device sizes
- **Apple-inspired UI**: Authentic Apple design language
- **Professional Typography**: Clean, modern font stack
- **Interactive Navbar**: Hover effects with backdrop blur
- **Feature Cards**: Highlighting MacBook Pro specifications

## 🚀 Tech Stack

- **Frontend Framework**: React 19.1.0
- **3D Graphics**: Three.js with React Three Fiber
- **3D Utilities**: React Three Drei for enhanced 3D components
- **Styling**: Tailwind CSS with custom CSS animations
- **Build Tool**: Vite for fast development and building
- **Asset Loading**: GLB models and texture loading

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/macbook-experience.git
   cd macbook-experience
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:5173
   ```

### Build for Production
```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── App.jsx           # Main application component
│   └── MacContainer.jsx  # 3D MacBook component
├── assets/
│   ├── mac.glb          # 3D MacBook model
│   └── red.jpg          # Texture file
├── styles/
│   ├── style.css        # Custom styles and animations
│   └── index.css        # Global styles
└── main.jsx             # Application entry point
```

## 🎯 Key Components

### MacContainer.jsx
- Handles 3D MacBook rendering and interactions
- Manages scroll-based screen animations  
- Implements mouse tracking and hover effects
- Contains floating text elements and particle systems

### App.jsx  
- Main application layout and UI components
- Loading screen management
- Interactive background effects
- Navigation and hero section

### CSS Animations
- Custom keyframe animations for smooth transitions
- Glassmorphism effects for modern UI
- Responsive design for all screen sizes
- Apple-inspired design system

## 🎨 Customization

### Colors & Theme
Modify the color scheme in `style.css`:
```css
:root {
  --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --accent-color: #60A5FA;
  --glass-bg: rgba(255, 255, 255, 0.1);
}
```

### 3D Model
Replace `mac.glb` in the public folder with your own 3D model. Ensure it follows the same naming conventions for materials.

### Animations
Adjust animation timings in `MacContainer.jsx`:
```javascript
// Modify these values for different animation speeds
useFrame((state, delta) => {
  meshes.screen.rotation.x = THREE.MathUtils.lerp(
    meshes.screen.rotation.x, 
    targetRotation, 
    delta * 2  // Adjust this multiplier
  );
});
```

## 🎬 Demo Features

- **Scroll to Explore**: Scroll down to see the MacBook screen open
- **Mouse Interaction**: Move your mouse to control MacBook rotation
- **Hover Effects**: Hover over the MacBook for scaling effects
- **Professional UI**: Clean, Apple-inspired interface
- **Responsive Design**: Works on desktop, tablet, and mobile

## 📈 Performance Optimization

- **Asset Optimization**: Compressed 3D models and textures
- **Efficient Rendering**: UseFrame with delta time for smooth animations
- **Memory Management**: Proper cleanup of Three.js resources
- **Code Splitting**: Vite handles automatic code splitting

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Apple Inc.** - Design inspiration
- **Three.js Community** - Amazing 3D library
- **React Three Fiber** - Excellent React integration
- **Poly Haven** - High-quality HDRI environments

## 📞 Contact

**Your Name** - [@yourusername](https://twitter.com/yourusername) - your.email@example.com

Project Link: [https://github.com/yourusername/macbook-experience](https://github.com/yourusername/macbook-experience)

---

⭐ **Star this repository if you found it helpful!** ⭐

*Built with ❤️ and lots of ☕*+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
