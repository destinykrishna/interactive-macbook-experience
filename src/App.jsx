import {Canvas} from "@react-three/fiber"
import React, { useState, useEffect } from 'react'
import "./style.css"
import {Environment, OrbitControls, ScrollControls, Stars} from "@react-three/drei"
import MacContainer from "./MacContainer"

const App = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    setTimeout(() => setIsLoaded(true), 1000);

    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="w-full h-screen font-[Helvetica_Now_Display] overflow-hidden">
      {/* Loading Screen */}
      <div className={`loading-screen ${isLoaded ? 'fade-out' : ''}`}>
        <div className="loader">
          <div className="apple-logo">🍎</div>
          <p className="text-white mt-4">Loading MacBook Experience...</p>
        </div>
      </div>

      {/* Interactive Background */}
      <div className="interactive-bg" 
           style={{
             transform: `translate(${mousePosition.x * 10}px, ${mousePosition.y * 10}px)`
           }}>
      </div>

      {/* Enhanced Navbar */}
      <div className="navbar line flex gap-10 pt-10 pb-3 absolute top-0 left-1/2 -translate-x-1/2 z-10">
        {["iPhone", "iPad", "services", "ios", "mac", "products"].map((item, index) => (
          <a 
            key={index}
            href="#" 
            className="nav-item text-white font-[500] text-sm capitalize hover:text-blue-400 transition-all duration-300 transform hover:scale-110"
          >
            {item}
          </a>
        ))}
      </div>

      {/* Enhanced Hero Section */}
      <div className="absolute flex flex-col items-center top-32 left-1/2 -translate-x-1/2 text-white z-10">
        <h3 className="masked text-7xl tracking-tighter font-[700] animate-title">macbook pro.</h3>
        <h5 className="text-2xl font-light mb-4 animate-subtitle">Oh so pro !</h5>
        <p className="text-center w-3/4 text-gray-300 mb-6 animate-description">
          Experience the power of M3 chip with stunning Liquid Retina XDR display
        </p>
        <div className="flex gap-4">
          <button className="cta-button primary">
            Learn More
          </button>
          <button className="cta-button secondary">
            Buy Now
          </button>
        </div>
        <div className="scroll-indicator">
          <span>Scroll to explore</span>
          <div className="scroll-arrow">↓</div>
        </div>
      </div>

      {/* Interactive Features Panel */}
      <div className="features-panel">
        <div className="feature-card">
          <h4>M3 Chip</h4>
          <p>8-core CPU</p>
        </div>
        <div className="feature-card">
          <h4>Memory</h4>
          <p>Up to 128GB</p>
        </div>
        <div className="feature-card">
          <h4>Display</h4>
          <p>Liquid Retina XDR</p>
        </div>
      </div>

    <Canvas camera={{fov:12, position:[0, -10, 220]}}>
      {/* Enhanced Lighting */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#blue" />
      
      <Environment
        files={[
          "https://dl.polyhaven.org/file/ph-assets/HDRIs/exr/4k/studio_small_09_4k.exr"
        ]}
      />

      <Stars 
        radius={300} 
        depth={60} 
        count={1000} 
        factor={7} 
        saturation={0} 
        fade={true} 
      />

      <ScrollControls pages={3} damping={0.1}>
        <MacContainer mousePosition={mousePosition} />
      </ScrollControls>

    </Canvas>
      </div>
  )
}

export default App
