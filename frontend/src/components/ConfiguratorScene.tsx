"use client";

import { useState, Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { useGLTF, Stage, OrbitControls, Environment, Html, useProgress } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import { XR, createXRStore, useXRHitTest, IfInSessionMode } from "@react-three/xr";
import * as THREE from 'three';
import { useRef } from "react";

// Component to load and display the GLTF model
function CarModel({ path, color, lightColor }: { path: string, color?: string, lightColor?: string }) {
    const { scene } = useGLTF(path);

    useEffect(() => {
        scene.traverse((child: any) => {
            if (child.isMesh && child.material) {
                const matName = child.material.name.toLowerCase();

                // Exterior paint color
                if (color && (matName.includes("paint") || matName.includes("body") || matName.includes("exterior") || matName.includes("carosserie") || matName.includes("shell") || matName.includes("material") || matName.includes("porsche_911_gt2") || matName.includes("clubsp"))) {
                    if (!child.userData.originalMat) child.userData.originalMat = child.material;
                    child.material.map = null; // Clear any conflicting baked albedo textures
                    child.material.color = new THREE.Color(color);
                    child.material.needsUpdate = true;
                }

                // Headlights / emissive light color
                if (lightColor && (matName.includes("light") || matName.includes("headlight") || matName.includes("emit") || matName.includes("lamp") || matName.includes("glass_red") || matName.includes("bulb"))) {
                    if (!child.userData.originalLightMat) child.userData.originalLightMat = child.material;
                    child.material.emissive = new THREE.Color(lightColor);
                    child.material.emissiveIntensity = 5.0; // intense glow to make it shine
                    child.material.color = new THREE.Color(lightColor);
                    child.material.needsUpdate = true;
                }

            }
        });
    }, [scene, color, lightColor]);

    return <primitive object={scene} />;
}

const LOADING_MESSAGES = [
    "Awaiting your command...",
    "Perfection cannot be rushed. You know this.",
    "Calibrating precision engineering for your exact specifications...",
    "Preparing the aerodynamic profile...",
    "True luxury is found in the details...",
    "The wait is always worth it for a masterpiece.",
    "Igniting the flat-six soul..."
];

// Elegant loading indicator for the 3D Canvas
function Loader() {
    const { progress } = useProgress();
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
        }, 2200);
        return () => clearInterval(interval);
    }, []);

    return (
        <Html center zIndexRange={[100, 0]}>
            <div className="flex flex-col items-center justify-center w-[300px] sm:w-[450px] h-fit bg-[#1a1714]/90 backdrop-blur-xl border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.6)] rounded-2xl p-10 text-white overflow-hidden relative">

                {/* Premium scanning light effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent h-[200%] -top-1/2 animate-[spin_5s_linear_infinite] pointer-events-none opacity-60 blur-xl"></div>

                <div className="relative z-10 font-mono text-4xl font-bold tracking-tighter mb-6 flex items-end gap-1 text-white">
                    {Math.round(progress)}<span className="text-xl text-porsche-red mb-1">%</span>
                </div>

                <div className="relative z-10 h-12 w-full flex items-center justify-center text-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={messageIndex}
                            initial={{ opacity: 0, filter: "blur(4px)", y: 5 }}
                            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                            exit={{ opacity: 0, filter: "blur(4px)", y: -5 }}
                            transition={{ duration: 0.5 }}
                            className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#d4cfc8] leading-relaxed absolute"
                        >
                            {LOADING_MESSAGES[messageIndex]}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Visual loading bar */}
                <div className="relative z-10 w-full h-[2px] bg-white/10 mt-6 overflow-hidden rounded-full">
                    <div
                        className="h-full bg-porsche-red transition-all duration-300 ease-out relative"
                        style={{ width: `${progress}%` }}
                    >
                        <div className="absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-white to-transparent opacity-80 blur-[2px]"></div>
                    </div>
                </div>
            </div>
        </Html>
    );
}

function ARPlacement({ children }: { children: React.ReactNode }) {
    const reticleRef = useRef<THREE.Mesh>(null);
    const [placedMatrix, setPlacedMatrix] = useState<THREE.Matrix4 | null>(null);

    useXRHitTest((results, getWorldMatrix) => {
        if (placedMatrix || !reticleRef.current) return;

        if (results.length > 0) {
            reticleRef.current.visible = true;
            const matrixHelper = new THREE.Matrix4();
            getWorldMatrix(matrixHelper, results[0]);
            reticleRef.current.position.setFromMatrixPosition(matrixHelper);
            reticleRef.current.quaternion.setFromRotationMatrix(matrixHelper);
        } else {
            reticleRef.current.visible = false;
        }
    }, 'viewer');

    const handlePlace = () => {
        if (reticleRef.current && reticleRef.current.visible && !placedMatrix) {
            const mat = new THREE.Matrix4();
            mat.copy(reticleRef.current.matrixWorld);
            setPlacedMatrix(mat);
        }
    };

    return (
        <group>
            {/* Provide a massive transparent background mesh to catch screen taps in AR (invisible but raycastable) */}
            <mesh visible={true} onPointerDown={handlePlace}>
                <sphereGeometry args={[100, 32, 32]} />
                <meshBasicMaterial side={THREE.BackSide} color="#ffffff" transparent opacity={0} depthWrite={false} />
            </mesh>

            {!placedMatrix && (
                <mesh ref={reticleRef} rotation-x={-Math.PI / 2} visible={false}>
                    <ringGeometry args={[0.4, 0.5, 32]} />
                    <meshBasicMaterial color="#ffffff" opacity={0.8} transparent />
                </mesh>
            )}

            {placedMatrix && (
                <group matrixAutoUpdate={false} matrix={placedMatrix}>
                    {children}
                </group>
            )}
        </group>
    );
}

const store = createXRStore();

export default function ConfiguratorScene({ currentModel, color, lightColor }: { currentModel: string, color?: string, lightColor?: string }) {
    return (
        <>
            <div className="absolute bottom-6 right-6 z-50 pointer-events-auto">
                <button
                    onClick={() => store.enterAR()}
                    className="bg-[#1a1714]/80 text-white hover:bg-porsche-red backdrop-blur-md px-6 py-3 rounded-full uppercase font-mono text-[10px] tracking-[0.2em] font-bold border border-white/10 transition-colors shadow-2xl flex items-center gap-2 group"
                >
                    <span className="group-hover:scale-110 transition-transform">👁️</span> View in AR
                </button>
            </div>
            <Canvas
                shadows
                dpr={[1, 2]}
                camera={{ position: [4, 1.5, 4], fov: 45 }}
                gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true }}
                onCreated={(state) => {
                    // Pre-initialize clear color and alpha to prevent react-three-fiber strict mode disposal bugs in new three.js versions
                    state.gl.setClearColor(new THREE.Color('#000000'), 0);
                }}
            >
                <XR store={store}>
                    <Suspense fallback={<Loader />}>
                        {/* Realistic Environment Lighting */}
                        <Environment preset="city" />
                        {/* Statically positioned for normal 3D view with Stage for shadows and lighting */}
                        <IfInSessionMode deny="immersive-ar">
                            <Stage environment="city" intensity={0.5} adjustCamera={false}>
                                <CarModel path={currentModel} color={color} lightColor={lightColor} />
                            </Stage>
                        </IfInSessionMode>

                        {/* Interactive Placement for AR view */}
                        <IfInSessionMode allow="immersive-ar">
                            <ambientLight intensity={0.5} />
                            <directionalLight position={[10, 10, 10]} intensity={2} castShadow />
                            <ARPlacement>
                                <CarModel path={currentModel} color={color} lightColor={lightColor} />
                            </ARPlacement>
                        </IfInSessionMode>
                    </Suspense>

                    {/* Mouse Controls to spin around the car */}
                    <OrbitControls
                        enableZoom={true}
                        minDistance={3}
                        maxDistance={10}
                        minPolarAngle={Math.PI / 4}
                        maxPolarAngle={Math.PI / 2}
                        autoRotate={true}
                        autoRotateSpeed={0.5}
                    />
                </XR>
            </Canvas>
        </>
    );
}

// Preload models for faster switching
useGLTF.preload("/models/2019_porsche_911_gt2_rs_clubsport.glb");
useGLTF.preload("/models/porsche_911_gt3.glb");
