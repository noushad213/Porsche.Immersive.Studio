"use client";

import { useState, MouseEvent } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { ShoppingCart, Heart, Menu } from "lucide-react";

export default function Hero({ onReplay }: { onReplay?: () => void }) {
    // Smooth springs for tracking mouse
    const mouseX = useSpring(0, { stiffness: 50, damping: 20 });
    const mouseY = useSpring(0, { stiffness: 50, damping: 20 });

    const handleMouseMove = (e: MouseEvent) => {
        // Calculate offset from center of screen (-1 to 1)
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        mouseX.set(x);
        mouseY.set(y);
    };

    // Parallax values based on mouse position
    const bgX = useTransform(mouseX, [-1, 1], [30, -30]);
    const bgY = useTransform(mouseY, [-1, 1], [30, -30]);
    const bgRotateX = useTransform(mouseY, [-1, 1], [-5, 5]);
    const bgRotateY = useTransform(mouseX, [-1, 1], [-5, 5]);

    const textX = useTransform(mouseX, [-1, 1], [-10, 10]);
    const textY = useTransform(mouseY, [-1, 1], [-10, 10]);

    return (
        <section
            className="relative w-full h-screen overflow-hidden flex flex-col justify-center bg-[#f8f6f3]"
            onMouseMove={handleMouseMove}
        >
            {/* Top Navigation Overlay (Icons only) */}
            <motion.nav
                className="absolute top-0 w-full px-6 py-8 flex justify-between items-center z-50 pointer-events-auto"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
            >
                {/* Brand in top left just for grounding */}
                <div className="font-mono text-xs tracking-widest text-black/50 uppercase">
                    Porsche.Studio
                </div>

                {/* Right side icons */}
                <div className="flex items-center gap-6">
                    <button className="text-[#2a2724] hover:text-porsche-red transition-colors">
                        <Heart className="w-5 h-5" strokeWidth={1.5} />
                    </button>
                    <button className="text-[#2a2724] hover:text-porsche-red transition-colors relative">
                        <ShoppingCart className="w-5 h-5" strokeWidth={1.5} />
                        <span className="absolute -top-1 -right-2 bg-porsche-red text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                            0
                        </span>
                    </button>
                    <div className="w-px h-6 bg-black/10 mx-2"></div>
                    <button className="text-[#2a2724] hover:text-porsche-red transition-colors flex items-center gap-2 uppercase font-mono text-xs tracking-widest">
                        <Menu className="w-5 h-5" strokeWidth={1.5} />
                        <span className="hidden md:inline">Menu</span>
                    </button>
                </div>
            </motion.nav>

            {/* Background container (Image) */}
            <motion.div
                className="absolute inset-0 z-0 bg-gradient-to-b from-[#ede9e3] to-[#f8f6f3] flex items-center justify-center pointer-events-none perspective-[1000px]"
                initial={{ scale: 1.05, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
            >
                <motion.img
                    src="/images/splash.png"
                    alt="Porsche Layout"
                    className="w-[80vw] md:w-[60vw] max-w-4xl object-contain opacity-[0.06] mix-blend-multiply filter grayscale saturate-0"
                    style={{
                        x: bgX,
                        y: bgY,
                        rotateX: bgRotateX,
                        rotateY: bgRotateY,
                        transformStyle: "preserve-3d"
                    }}
                />

                {/* Grid texture overlay for that premium technical feel tying it to the splash screen */}
                <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: "linear-gradient(#2a2724 1px, transparent 1px), linear-gradient(90deg, #2a2724 1px, transparent 1px)", backgroundSize: "48px 48px" }}></div>
            </motion.div>

            {/* Center Content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 pointer-events-none">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
                    className="flex flex-col items-center pointer-events-none"
                    style={{
                        x: textX,
                        y: textY
                    }}
                >
                    <h2 className="text-porsche-red font-mono tracking-widest uppercase text-xs md:text-sm mb-4">
                        The Immersive Experience
                    </h2>
                    <h1 className="text-6xl md:text-9xl font-bold uppercase tracking-tighter text-[#1a1714] mb-6 leading-none">
                        Porsche<br /><span className="text-4xl md:text-7xl text-[#8c8882]">Studio</span>
                    </h1>
                    <p className="text-[#8c8882] text-base md:text-lg max-w-lg font-light leading-relaxed mb-12">
                        Configure the ultimate machine, or travel back in time to experience the heritage of motorsport engineering.
                    </p>
                </motion.div>

                {/* Central Action Buttons */}
                <motion.div
                    className="flex flex-col md:flex-row gap-6 w-full max-w-md justify-center mt-4 pointer-events-auto"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.6 }}
                >
                    <button className="group relative w-full md:w-auto px-10 py-4 bg-transparent border border-[#d4cfc8] text-[#1a1714] font-medium flex-1 items-center justify-center rounded-sm hover:border-[#1a1714] transition-all duration-300 uppercase tracking-[0.2em] text-xs backdrop-blur-sm overflow-hidden shadow-sm hover:shadow-md bg-white/50">
                        <span className="relative z-10 transition-colors duration-300 group-hover:text-white">Explore Models</span>
                        <div className="absolute inset-0 bg-[#1a1714] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out z-0"></div>
                    </button>

                    <button className="group relative w-full md:w-auto px-10 py-4 bg-porsche-red text-white border border-porsche-red font-medium flex-1 items-center justify-center rounded-sm transition-all duration-300 uppercase tracking-[0.2em] text-xs overflow-hidden shadow-sm hover:shadow-lg hover:shadow-porsche-red/20 shadow-porsche-red/10">
                        <span className="relative z-10">Enter Journey</span>
                        <div className="absolute inset-0 bg-[#e01535] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out z-0"></div>
                    </button>
                </motion.div>
            </div>

            {/* Temporary debug button for Phase 1 testing! */}
            {onReplay && (
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    onClick={onReplay}
                    className="absolute bottom-8 left-6 px-4 py-2 bg-porsche-red/10 text-porsche-red border border-porsche-red/30 rounded-full text-[10px] uppercase font-bold tracking-widest hover:bg-porsche-red hover:text-white transition-all cursor-pointer z-50 pointer-events-auto shadow-sm"
                >
                    [Debug] Replay Splash
                </motion.button>
            )}
        </section>
    );
}
