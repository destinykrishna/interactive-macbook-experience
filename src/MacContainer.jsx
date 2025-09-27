import { useGLTF, useScroll, useTexture, Text, Float, Html } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber';
import React, { useRef, useState, useEffect } from 'react'
import * as THREE from 'three'

const MacContainer = ({ mousePosition }) => {
    const groupRef = useRef();
    const [hovered, setHovered] = useState(false);
    const [clicked, setClicked] = useState(false);
    const hoverTimeoutRef = useRef();
    const { viewport } = useThree();
    
    let model = useGLTF("./mac.glb");
    let tex = useTexture("./red.jpg")
    let meshes = {}
    
    model.scene.traverse(e => {
        meshes[e.name] = e
    })

    // Enhanced material setup
    if (meshes.screen) {
        meshes.screen.rotation.x = THREE.MathUtils.degToRad(180)
    }
    if (meshes.matte) {
        meshes.matte.material.map = tex
        meshes.matte.material.emissiveIntensity = 0
        meshes.matte.material.metalness = 0
        meshes.matte.material.roughness = 1
    }
    
    let data = useScroll()

    // Debounced hover handlers
    const handlePointerOver = () => {
        clearTimeout(hoverTimeoutRef.current);
        setHovered(true);
    };

    const handlePointerOut = () => {
        clearTimeout(hoverTimeoutRef.current);
        hoverTimeoutRef.current = setTimeout(() => {
            setHovered(false);
        }, 50); // Small delay to prevent flickering
    };

    // Cleanup timeout on unmount
    useEffect(() => {
        return () => {
            clearTimeout(hoverTimeoutRef.current);
        };
    }, []);

    useFrame((state, delta) => {
        if (meshes.screen) {
            // Enhanced screen rotation with scroll - with deadzone at extremes
            const scrollOffset = data.offset;
            let adjustedOffset = scrollOffset;
            
            // Create deadzone at bottom (when scroll is near 1.0)
            if (scrollOffset > 0.9) {
                adjustedOffset = 1.0; // Lock to fully open
            } else if (scrollOffset < 0.1) {
                adjustedOffset = 0; // Lock to fully closed
            }
            
            const scrollTargetRotation = THREE.MathUtils.degToRad(180 - adjustedOffset * 90);
            
            // Smooth interpolation for screen rotation
            meshes.screen.rotation.x = THREE.MathUtils.lerp(
                meshes.screen.rotation.x, 
                scrollTargetRotation, 
                delta * 1.2  // Slightly slower for stability
            );
        }
        
        // Mouse interaction - separate from scroll
        if (groupRef.current && mousePosition) {
            // Smooth mouse tracking with reduced intensity
            const targetRotationY = mousePosition.x * 0.08; // Reduced from 0.1
            const targetRotationX = mousePosition.y * 0.04; // Reduced from 0.05
            
            groupRef.current.rotation.y = THREE.MathUtils.lerp(
                groupRef.current.rotation.y,
                targetRotationY,
                delta * 1.5
            );
            groupRef.current.rotation.x = THREE.MathUtils.lerp(
                groupRef.current.rotation.x,
                targetRotationX,
                delta * 1.5
            );
        }

        // Gentle floating animation - reduced intensity
        if (groupRef.current) {
            const floatY = -10 + Math.sin(state.clock.elapsedTime * 0.3) * 0.3; // Reduced frequency and amplitude
            groupRef.current.position.y = THREE.MathUtils.lerp(
                groupRef.current.position.y,
                floatY,
                delta * 2
            );
        }

        // Hover effect - smooth scaling only
        if (groupRef.current) {
            const targetScale = hovered ? 1.02 : clicked ? 0.98 : 1; // Reduced scale difference
            const currentScale = groupRef.current.scale.x;
            const newScale = THREE.MathUtils.lerp(currentScale, targetScale, delta * 3);
            groupRef.current.scale.setScalar(newScale);
        }
    })

    return (
        <group>
            {/* Main MacBook */}
            <group 
                ref={groupRef}
                position={[0, -10, 20]}
                onPointerOver={handlePointerOver}
                onPointerOut={handlePointerOut}
                onPointerDown={() => setClicked(true)}
                onPointerUp={() => setClicked(false)}
            >
                <primitive object={model.scene}/>
                
                {/* Screen Content */}
                <Html
                    transform
                    wrapperClass="screen-content"
                    distanceFactor={1.17}
                    position={[0, 0.5, -1.4]}
                    rotation-x={-0.256}
                >
                    <div className="screen-display">
                        <div className="macos-dock">
                            <div className="dock-item">🌐</div>
                            <div className="dock-item">💻</div>
                            <div className="dock-item">📱</div>
                            <div className="dock-item">⚡</div>
                        </div>
                        <div className="screen-info">
                            <h3>MacBook Pro M3</h3>
                            <p>Unleash your creativity</p>
                        </div>
                    </div>
                </Html>
            </group>

            {/* Floating Elements */}
            <Float speed={2} rotationIntensity={1} floatIntensity={2}>
                <Text
                    position={[-15, 5, 0]}
                    rotation={[0, Math.PI / 6, 0]}
                    fontSize={2}
                    color="#60A5FA"
                    anchorX="center"
                    anchorY="middle"
                >
                    M3 CHIP
                </Text>
            </Float>

            <Float speed={1.5} rotationIntensity={2} floatIntensity={1}>
                <Text
                    position={[15, -5, 0]}
                    rotation={[0, -Math.PI / 6, 0]}
                    fontSize={1.5}
                    color="#F59E0B"
                    anchorX="center"
                    anchorY="middle"
                >
                    LIQUID RETINA XDR
                </Text>
            </Float>

            <Float speed={2.5} rotationIntensity={0.5} floatIntensity={3}>
                <Text
                    position={[0, 15, -10]}
                    fontSize={1.2}
                    color="#10B981"
                    anchorX="center"
                    anchorY="middle"
                >
                    22-HOUR BATTERY
                </Text>
            </Float>

            {/* Particle Effects */}
            <points>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        count={100}
                        array={new Float32Array(Array.from({ length: 300 }, () => (Math.random() - 0.5) * 100))}
                        itemSize={3}
                    />
                </bufferGeometry>
                <pointsMaterial size={0.5} color="#3B82F6" transparent opacity={0.6} />
            </points>
        </group>
    )
}

export default MacContainer
