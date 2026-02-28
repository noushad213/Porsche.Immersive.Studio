"use client";

import { Suspense, useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, useGLTF, ContactShadows, PresentationControls } from "@react-three/drei";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";

// Helper component to load and display the GLB model
function CarModel({ url, color }: { url: string; color: string }) {
    const { scene } = useGLTF(url);
    const ref = useRef<THREE.Group>(null);

    // Apply color change to the car body material
    // Note: Finding the exact mesh name requires knowing the GLB structure.
    // For this generic prototype, we will traverse and look for materials that might be the body.
    scene.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            const material = mesh.material as THREE.MeshStandardMaterial;

            // A common heuristic: applying the selected color to materials that look like car paint
            // You may need to adjust this depending on the specific GLB model's material names
            if (material.name.toLowerCase().includes("paint") || material.name.toLowerCase().includes("body") || material.name.toLowerCase().includes("red")) {
                // Clone material so we don't accidentally affect other same-material objects or original cache
                if (!mesh.userData.originalMaterial) {
                    mesh.userData.originalMaterial = material.clone();
                    mesh.material = mesh.userData.originalMaterial;
                }

                // Smoothly interpolate color
                const targetColor = new THREE.Color(color);
                (mesh.material as THREE.MeshStandardMaterial).color.lerp(targetColor, 0.1);
            }
        }
    });

    // Slow rotation for presentation
    useFrame((state, delta) => {
        if (ref.current) {
            // ref.current.rotation.y += delta * 0.1; // Optional constant rotation
        }
    });

    return <primitive ref={ref} object={scene} scale={1} position={[0, -0.5, 0]} />;
}

export default function Configurator() {
    const [activeModel, setActiveModel] = useState<string>("/models/2019_porsche_911_gt2_rs_clubsport.glb");
    const [activeColor, setActiveColor] = useState<string>("#D5001C"); // Porsche Red
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const colors = [
        { name: "Guards Red", value: "#D5001C" },
        { name: "Agate Grey", value: "#4a4c4f" },
        { name: "Racing Yellow", value: "#f9d71c" },
        { name: "White", value: "#ffffff" },
    ];

    const models = [
        { name: "911 GT2 RS", url: "/models/2019_porsche_911_gt2_rs_clubsport.glb" },
        { name: "911 Targa 4 GTS", url: "/models/2025_porsche_911_targa_4_gts.glb" },
        { name: "Cayman GT4", url: "/models/porche_caymangt4.glb" },
    ];

    const handleModelChange = (url: string) => {
        if (url === activeModel) return;
        setIsLoading(true);
        setActiveModel(url);
        // Simulate deliberate loading delay for premium feel
        setTimeout(() => setIsLoading(false), 800);
    };

    return (
        <section className="relative w-full h-screen bg-[#050505] flex flex-col md:flex-row overflow-hidden border-t border-white/5">

            {/* 3D Viewer Area */}
            <div className="relative w-full md:w-2/3 h-[60vh] md:h-full cursor-grab active:cursor-grabbing">

                {/* Mid-Session Loading Overlay */}
                <AnimatePresence>
                    {isLoading && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 z-20 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center"
                        >
                            <div className="w-48 h-[1px] bg-white/20 relative overflow-hidden mb-4">
                                <motion.div
                                    className="absolute inset-0 bg-porsche-red"
                                    initial={{ x: "-100%" }}
                                    animate={{ x: "100%" }}
                                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                />
                            </div>
                            <p className="text-white/50 text-xs uppercase tracking-[0.2em]">Preparing Experience</p>
                        </motion.div>
                    )}
                </AnimatePresence>

                <Canvas shadows camera={{ position: [5, 2, 6], fov: 45 }}>
                    <color attach="background" args={["#050505"]} />
                    {/* Subtle ambient light + direct sunlight for specular highlights on paint */}
                    <ambientLight intensity={0.4} />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
                    <Environment preset="city" environmentIntensity={0.8} /> {/* Realistic reflections */}

                    <PresentationControls
                        speed={1.5}
                        global={false}
                        cursor={true}
                        snap={false}
                        polar={[-Math.PI / 4, Math.PI / 4]} // Limit vertical rotation
                        azimuth={[-Infinity, Infinity]} // Allow full horizontal rotation
                    >
                        <Suspense fallback={null}>
                            <CarModel url={activeModel} color={activeColor} />
                            <ContactShadows position={[0, -0.5, 0]} opacity={0.7} scale={10} blur={2.5} far={4} />
                        </Suspense>
                    </PresentationControls>
                </Canvas>

                {/* 3D Viewer Hints */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 pointer-events-none opacity-50">
                    <span className="text-[10px] uppercase tracking-widest text-white">Drag to rotate</span>
                </div>
            </div>

            {/* Configurator UI Sidebar */}
            <div className="w-full md:w-1/3 h-[40vh] md:h-full bg-[#0a0a0a] border-l border-white/5 flex flex-col justify-center px-8 md:px-12 relative z-10">

                <div className="mb-10">
                    <h3 className="text-white text-3xl font-bold uppercase tracking-tight mb-2">Configure</h3>
                    <p className="text-gray-500 text-sm">Personalize your performance machine.</p>
                </div>

                {/* Model Selector */}
                <div className="mb-8">
                    <h4 className="text-gray-400 text-xs uppercase tracking-widest mb-4">Select Model</h4>
                    <div className="flex flex-col gap-2">
                        {models.map((m) => (
                            <button
                                key={m.name}
                                onClick={() => handleModelChange(m.url)}
                                className={`text-left px-5 py-3 border transition-colors ${activeModel === m.url
                                        ? "border-porsche-red bg-white/5 text-white"
                                        : "border-white/10 text-gray-400 hover:border-white/30 hover:text-white"
                                    }`}
                            >
                                <span className="uppercase text-sm tracking-wide font-medium">{m.name}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Color Selector */}
                <div className="mb-10">
                    <h4 className="text-gray-400 text-xs uppercase tracking-widest mb-4 flex justify-between">
                        <span>Exterior Color</span>
                        <span className="text-white">{colors.find(c => c.value === activeColor)?.name}</span>
                    </h4>
                    <div className="flex gap-4">
                        {colors.map((c) => (
                            <button
                                key={c.name}
                                onClick={() => setActiveColor(c.value)}
                                className={`w-10 h-10 rounded-full border-2 transition-all hover:scale-110 ${activeColor === c.value ? "border-white scale-110 shadow-[0_0_15px_rgba(255,255,255,0.3)]" : "border-transparent"
                                    }`}
                                style={{ backgroundColor: c.value }}
                                aria-label={c.name}
                            />
                        ))}
                    </div>
                </div>

                {/* Mock Action Buttons */}
                <div className="flex gap-4 mt-auto md:mt-0">
                    <button className="flex-1 py-4 bg-white text-black font-semibold uppercase tracking-widest text-xs hover:bg-gray-200 transition-colors">
                        Order
                    </button>
                    <button className="flex-1 py-4 bg-transparent border border-white/20 text-white font-semibold uppercase tracking-widest text-xs hover:bg-white/10 transition-colors">
                        Save
                    </button>
                </div>
            </div>
        </section>
    );
}

// Preload models for faster switching
useGLTF.preload("/models/2019_porsche_911_gt2_rs_clubsport.glb");
useGLTF.preload("/models/2025_porsche_911_targa_4_gts.glb");
useGLTF.preload("/models/porche_caymangt4.glb");
