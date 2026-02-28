"use client";

import { useState, Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { useGLTF, Stage, OrbitControls, Environment, Html, useProgress } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";

// Component to load and display the GLTF model
function CarModel({ path }: { path: string }) {
    const { scene } = useGLTF(path);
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

export default function ModelsPage() {
    // State to hold the current selected model
    const [currentModel, setCurrentModel] = useState("/models/2019_porsche_911_gt2_rs_clubsport.glb");

    return (
        <main className="w-full h-screen bg-[#f8f6f3] text-[#1a1714] flex flex-col relative overflow-hidden">
            <Navbar />

            <div className="flex-1 w-full h-full relative">

                {/* 3D Canvas rendering the cars */}
                <div className="absolute inset-0 z-0">
                    <Canvas shadows dpr={[1, 2]} camera={{ position: [4, 1.5, 4], fov: 45 }}>
                        <Suspense fallback={<Loader />}>
                            {/* Realistic Environment Lighting */}
                            <Environment preset="city" />

                            {/* The Car Model positioned nicely */}
                            <Stage environment="city" intensity={0.5} adjustCamera={false}>
                                <CarModel path={currentModel} />
                            </Stage>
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
                    </Canvas>
                </div>

                {/* 2D HTML User Interface overlaid on top of the 3D canvas */}
                <div className="relative z-10 w-full h-full pointer-events-none flex flex-col justify-between p-6 md:p-16">

                    {/* Top Heading */}
                    <div className="mt-24 pointer-events-auto w-fit bg-white/50 backdrop-blur-md p-6 rounded-2xl border border-white">
                        <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter">Configure</h1>
                        <p className="text-[#8c8882] mt-2 font-mono text-xs uppercase tracking-widest text-shadow-sm">Select Your Machine</p>
                    </div>

                    {/* Bottom Model Selector Controls */}
                    <div className="mb-10 pointer-events-auto flex gap-4 bg-white/50 backdrop-blur-md p-4 rounded-full border border-white w-fit mx-auto shadow-xl">
                        <button
                            onClick={() => setCurrentModel("/models/2019_porsche_911_gt2_rs_clubsport.glb")}
                            className={`px-6 py-2 rounded-full uppercase font-mono text-xs font-bold transition-all ${currentModel.includes("gt2") ? "bg-porsche-red text-white shadow-md shadow-porsche-red/20" : "text-[#1a1714] hover:bg-black/5"}`}
                        >
                            911 GT2 RS
                        </button>
                        <button
                            onClick={() => setCurrentModel("/models/porsche_911_gt3.glb")}
                            className={`px-6 py-2 rounded-full uppercase font-mono text-xs font-bold transition-all ${currentModel.includes("gt3") ? "bg-porsche-red text-white shadow-md shadow-porsche-red/20" : "text-[#1a1714] hover:bg-black/5"}`}
                        >
                            911 GT3
                        </button>
                        <button
                            onClick={() => setCurrentModel("/models/free_porsche_911_carrera_4s.glb")}
                            className={`px-6 py-2 rounded-full uppercase font-mono text-xs font-bold transition-all ${currentModel.includes("carrera") ? "bg-porsche-red text-white shadow-md shadow-porsche-red/20" : "text-[#1a1714] hover:bg-black/5"}`}
                        >
                            Carrera 4S
                        </button>
                        <button
                            onClick={() => setCurrentModel("/models/Porche 918 Spyder 2014.glb")}
                            className={`px-6 py-2 rounded-full uppercase font-mono text-xs font-bold transition-all ${currentModel.includes("918") ? "bg-porsche-red text-white shadow-md shadow-porsche-red/20" : "text-[#1a1714] hover:bg-black/5"}`}
                        >
                            918 Spyder
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
}

// Preload models for faster switching
useGLTF.preload("/models/2019_porsche_911_gt2_rs_clubsport.glb");
useGLTF.preload("/models/free_porsche_911_carrera_4s.glb");
useGLTF.preload("/models/porsche_911_gt3.glb");
useGLTF.preload("/models/Porche 918 Spyder 2014.glb");
