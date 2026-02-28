"use client";

import { motion } from "framer-motion";

export default function Hero({ onReplay }: { onReplay?: () => void }) {
    return (
        <section className="relative w-full h-screen overflow-hidden flex flex-col justify-center px-6 md:px-20 bg-[#0a0a0a]">
            {/* Background container for future 3D or video */}
            <motion.div
                className="absolute inset-0 z-0 bg-gradient-to-b from-[#111] to-black"
                initial={{ scale: 1.05, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
            >
                {/* Placeholder for Canvas / 3D Configurator Hero View */}
            </motion.div>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 h-full items-center pt-20">
                {/* Left Side: Brand & CTA */}
                <div className="flex flex-col items-start gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
                    >
                        <h2 className="text-porsche-red font-mono tracking-widest uppercase text-xs md:text-sm mb-3">
                            Porsche Immersive
                        </h2>
                        <h1 className="text-5xl md:text-8xl font-bold uppercase tracking-tight text-white mb-4 leading-none">
                            911 GT2 RS
                        </h1>
                        <p className="text-gray-400 text-base md:text-lg max-w-md font-light leading-relaxed">
                            Experience the pinnacle of motorsport engineering, brought directly to the digital realm.
                        </p>
                    </motion.div>

                    <motion.div
                        className="flex flex-wrap gap-4 mt-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.6 }}
                    >
                        <button className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors uppercase tracking-widest text-xs flex items-center justify-center min-w-[140px]">
                            Explore
                        </button>
                        <button className="px-8 py-3 bg-transparent border border-white/20 text-white font-semibold flex items-center justify-center rounded-full hover:bg-white/10 transition-colors uppercase tracking-widest text-xs min-w-[140px] backdrop-blur-sm">
                            Configure
                        </button>
                    </motion.div>
                </div>

                {/* Right Side: Info Cards */}
                <div className="hidden md:flex flex-col items-end gap-5 h-full justify-center pr-10">
                    <InfoCard title="Power" value="700" unit="hp" delay={0.8} />
                    <InfoCard title="0-100 km/h" value="2.8" unit="s" delay={0.9} />
                    <InfoCard title="Top Track Speed" value="340" unit="km/h" delay={1.0} />
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
            >
                {/* Temporary debug button for Phase 1 testing! */}
                {onReplay && (
                    <button
                        onClick={onReplay}
                        className="mb-8 px-4 py-2 bg-porsche-red/20 text-porsche-red border border-porsche-red/50 rounded-full text-[10px] uppercase font-bold tracking-widest hover:bg-porsche-red hover:text-white transition-all cursor-pointer z-50 pointer-events-auto"
                    >
                        [Debug] Replay Splash
                    </button>
                )}

                <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-medium">Scroll to ignite</span>
                <div className="w-[1px] h-16 bg-white/10 relative overflow-hidden">
                    <motion.div
                        className="absolute top-0 left-0 w-full h-1/2 bg-porsche-red"
                        animate={{ y: ["-100%", "200%"] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    />
                </div>
            </motion.div>
        </section>
    );
}

function InfoCard({ title, value, unit, delay }: { title: string, value: string, unit: string, delay: number }) {
    return (
        <motion.div
            className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] p-5 rounded-2xl w-56 shadow-2xl relative overflow-hidden group"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
            {/* Subtle hover gleam */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="text-gray-400 uppercase text-[10px] tracking-[0.2em] mb-2">{title}</div>
            <div className="flex items-baseline gap-1.5">
                <span className="text-4xl font-bold text-white tracking-tighter">{value}</span>
                <span className="text-porsche-red font-mono text-sm tracking-wider">{unit}</span>
            </div>
        </motion.div>
    );
}
