"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

export default function Footer() {
    const container = useRef<HTMLDivElement>(null);

    // Track the scroll progress of the footer itself coming into view
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start end", "end end"]
    });

    // Apply a smooth parallax slide-up effect on the inner content
    // This creates that "Charter Labs" signature nested scroll reveal feel
    const y = useTransform(scrollYProgress, [0, 1], ["-30%", "0%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.5, 1]);

    return (
        <footer ref={container} className="relative w-full h-[60vh] bg-[#1a1714] text-white overflow-hidden" style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}>
            <motion.div
                style={{ y, opacity }}
                className="w-full h-full flex flex-col justify-between pt-16 pb-6"
            >
                {/* Top Links Section */}
                <div className="flex flex-col md:flex-row justify-between w-full max-w-7xl mx-auto z-10 px-8 md:px-16">
                    {/* Branding/Info */}
                    <div className="flex flex-col gap-6 mb-16 md:mb-0">
                        <span className="font-mono text-sm tracking-widest text-[#8c8882] uppercase">Porsche.Studio</span>
                        <p className="text-sm md:text-base max-w-sm text-white/70 font-light leading-relaxed">
                            Digital showroom and heritage experience built for the ultimate motorsport enthusiast.
                        </p>
                        <div className="flex gap-4 mt-2">
                            <button className="w-fit px-6 py-3 bg-transparent border border-[#d4cfc8]/20 text-white font-medium flex items-center justify-center rounded-sm hover:border-white transition-all duration-300 uppercase tracking-[0.2em] text-[10px] backdrop-blur-sm">
                                Contact Studio
                            </button>
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div className="grid grid-cols-2 gap-12 md:gap-24">
                        <div className="flex flex-col gap-4">
                            <span className="font-mono text-xs tracking-widest text-[#e01535] uppercase mb-1">Vehicles</span>
                            <a href="#" className="text-sm font-light text-white/60 hover:text-white transition-colors font-mono uppercase tracking-[0.15em] relative w-fit after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-white hover:after:w-full after:transition-all after:duration-300">911 GT2 RS</a>
                            <a href="#" className="text-sm font-light text-white/60 hover:text-white transition-colors font-mono uppercase tracking-[0.15em] relative w-fit after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-white hover:after:w-full after:transition-all after:duration-300">718 Cayman GT4</a>
                            <a href="#" className="text-sm font-light text-white/60 hover:text-white transition-colors font-mono uppercase tracking-[0.15em] relative w-fit after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-white hover:after:w-full after:transition-all after:duration-300">Taycan Turbo S</a>
                            <a href="#" className="text-sm font-light text-white/60 hover:text-white transition-colors font-mono uppercase tracking-[0.15em] relative w-fit after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-white hover:after:w-full after:transition-all after:duration-300">Panamera GTS</a>
                        </div>
                        <div className="flex flex-col gap-4">
                            <span className="font-mono text-xs tracking-widest text-[#e01535] uppercase mb-1">Company</span>
                            <a href="#" className="text-sm font-light text-white/60 hover:text-white transition-colors font-mono uppercase tracking-[0.15em] relative w-fit after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-white hover:after:w-full after:transition-all after:duration-300">Motorsport</a>
                            <a href="#" className="text-sm font-light text-white/60 hover:text-white transition-colors font-mono uppercase tracking-[0.15em] relative w-fit after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-white hover:after:w-full after:transition-all after:duration-300">Heritage</a>
                            <a href="#" className="text-sm font-light text-white/60 hover:text-white transition-colors font-mono uppercase tracking-[0.15em] relative w-fit after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-white hover:after:w-full after:transition-all after:duration-300">Careers</a>
                            <a href="#" className="text-sm font-light text-white/60 hover:text-white transition-colors font-mono uppercase tracking-[0.15em] relative w-fit after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-white hover:after:w-full after:transition-all after:duration-300">Press</a>
                        </div>
                    </div>
                </div>

                {/* Huge Bottom Text - The signature of this design */}
                <div className="mt-auto w-full flex flex-col items-center relative overflow-hidden">
                    <h1 className="text-[15vw] leading-[0.7] font-bold uppercase tracking-tighter text-[#2a2724] select-none text-center w-full mix-blend-screen opacity-60">
                        PORSCHE
                    </h1>

                    <div className="absolute bottom-4 w-full flex justify-between items-center text-[10px] md:text-xs font-mono tracking-[0.3em] text-[#8c8882] uppercase z-10 px-8 md:px-16 mix-blend-difference">
                        <span>© 2025 Porsche Studio</span>
                        <div className="flex gap-8">
                            <a href="#" className="hover:text-white transition-colors">Terms</a>
                            <a href="#" className="hover:text-white transition-colors">Privacy</a>
                        </div>
                    </div>
                </div>
            </motion.div>
        </footer>
    );
}
