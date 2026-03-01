"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, MotionValue } from "framer-motion";

const STAGES = [
    {
        id: "356",
        img: "/journey/1.png",
        fallback: "https://images.unsplash.com/photo-1596704177309-fa89b33a5b6c?auto=format&fit=crop&q=80",
        year: "1948",
        title: "Where it all began.",
        specs: ["Air-cooled", "Lightweight", "Hand-built philosophy"],
        bgClass: "from-[#fdfbf7] to-[#f4ecd8]", // light sepia
        atmosphere: "grain",
    },
    {
        id: "911",
        img: "/journey/2.avif",
        fallback: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80",
        year: "1964",
        title: "An Icon is Born.",
        specs: ["Rear-engine layout", "Timeless silhouette", "Motorsport DNA"],
        bgClass: "from-[#f8f9fa] to-[#e9ecef]", // cool light metallic
        atmosphere: "grid",
    },
    {
        id: "turbo",
        img: "/journey/3.png",
        fallback: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&q=80",
        year: "1974",
        title: "TURBO - Pressure creates performance.",
        specs: ["Twin Turbocharged", "Explosive torque", "0–100 in seconds"],
        bgClass: "from-[#f1f3f5] to-[#dee2e6]", // light grey
        atmosphere: "smoke",
    },
    {
        id: "taycan",
        img: "/journey/4.png",
        fallback: "https://images.unsplash.com/photo-1620882813898-32a2f8d87b32?auto=format&fit=crop&q=80",
        year: "2019",
        title: "Electric Revolution - Silence. Precision. Future.",
        specs: ["800V architecture", "Instant torque", "Zero emissions"],
        bgClass: "from-[#f0f4f8] to-[#e1e7ec]", // light cool blue
        atmosphere: "lines",
    },
    {
        id: "gt3",
        img: "/journey/5.png",
        fallback: "https://images.unsplash.com/photo-1618331835717-801e976710b2?auto=format&fit=crop&q=80",
        year: "1999",
        title: "GT3 - No compromises.",
        specs: ["Naturally aspirated", "High-revving engine", "Track-bred aerodynamics"],
        bgClass: "from-[#ffffff] to-[#f8f9fa]", // crisp white
        atmosphere: "asphalt",
    }
];

export default function StoryStack() {
    const container = useRef<HTMLElement>(null);

    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start start", "end end"]
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 50, damping: 20, restDelta: 0.001
    });

    return (
        <section ref={container} className="relative w-full text-black bg-white selection:bg-black selection:text-white" style={{ height: "600vh" }}>
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                {STAGES.map((stage, i) => (
                    <StageLayer key={stage.id} stage={stage} index={i} total={STAGES.length} progress={smoothProgress} />
                ))}
                <FinalEvolution progress={smoothProgress} total={STAGES.length} />
            </div>
        </section>
    );
}

function StageLayer({ stage, index, total, progress }: { stage: any, index: number, total: number, progress: MotionValue<number> }) {
    const segments = total + 1;
    const start = index / segments;
    const end = (index + 1) / segments;

    const fadeInEnd = start + ((end - start) * 0.2);
    const fadeOutStart = start + ((end - start) * 0.8);

    const opacity = useTransform(
        progress,
        [start, fadeInEnd, fadeOutStart, end],
        index === 0 ? [1, 1, 1, 0] : [0, 1, 1, 0]
    );

    const bgY = useTransform(progress, [start, end], ["15vh", "-15vh"]);
    const atmosphereY = useTransform(progress, [start, end], ["25vh", "-25vh"]);
    const carY = useTransform(progress, [start, end], ["45vh", "-35vh"]);
    const textY = useTransform(progress, [start, end], ["60vh", "-60vh"]);

    const carScale = useTransform(progress, [start, end], [0.95, 1.05]);

    const blurObj = useTransform(
        progress,
        [start, fadeInEnd, fadeOutStart, end],
        ["blur(12px)", "blur(0px)", "blur(0px)", "blur(12px)"]
    );
    const initialBlur = useTransform(progress, [fadeOutStart, end], ["blur(0px)", "blur(12px)"]);
    const filter = index === 0 ? initialBlur : blurObj;

    return (
        <motion.div style={{ opacity, filter, pointerEvents: "none" }} className="absolute inset-0">
            <motion.div style={{ y: bgY }} className={`absolute -inset-[30vh] bg-gradient-to-b ${stage.bgClass} z-0`} />
            <Atmosphere type={stage.atmosphere} y={atmosphereY} />

            <motion.img
                src={stage.img}
                alt={`Porsche ${stage.year}`}
                onError={(e) => { e.currentTarget.src = stage.fallback; }}
                style={{ y: carY, scale: carScale }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] md:w-[60vw] max-w-5xl object-contain z-20 drop-shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
            />

            <motion.div style={{ y: textY }} className="absolute inset-0 flex flex-col items-center justify-between py-[12vh] px-6 md:px-12 z-30">
                <div className="flex flex-col items-center justify-center pt-10">
                    <h2 className={`font-bold uppercase tracking-tighter text-black mb-2 leading-none text-center ${stage.year.length > 4 ? 'text-5xl md:text-7xl max-w-3xl' : 'text-8xl md:text-[12rem]'}`}>
                        {stage.year}
                    </h2>
                    <p className="text-xl md:text-3xl font-light text-black/80 tracking-widest mt-4 uppercase text-center bg-white/40 backdrop-blur-sm px-6 py-2 rounded-full border border-black/10 shadow-sm">
                        {stage.title}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-16 w-full max-w-6xl mt-auto pb-4 md:pb-10">
                    {stage.specs.map((spec: string, idx: number) => (
                        <SpecItem
                            key={idx}
                            spec={spec}
                            idx={idx}
                            progress={progress}
                            start={start}
                            end={end}
                            fadeOutStart={fadeOutStart}
                        />
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );
}

function SpecItem({ spec, idx, progress, start, end, fadeOutStart }: { spec: string, idx: number, progress: MotionValue<number>, start: number, end: number, fadeOutStart: number }) {
    const specStart = start + (end - start) * 0.25 + (idx * 0.05 * (end - start));
    const specEnd = specStart + (end - start) * 0.15;

    const specOpacity = useTransform(progress, [specStart, specEnd, fadeOutStart, end], [0, 1, 1, 0]);
    const specY = useTransform(progress, [specStart, specEnd], [30, 0]);

    return (
        <motion.div style={{ opacity: specOpacity, y: specY }} className="text-left font-mono text-xs md:text-sm uppercase tracking-widest text-[#333]">
            <span className="block w-12 h-[2px] bg-porsche-red mb-4" />
            {spec}
        </motion.div>
    );
}

function Atmosphere({ type, y }: { type: string, y: any }) {
    if (type === "grain") {
        return <motion.div style={{ y, backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png')" }} className="absolute -inset-[30vh] opacity-[0.08] pointer-events-none z-10 mix-blend-multiply border-[20vh] border-transparent" />;
    }
    if (type === "grid") {
        return <motion.div style={{ y, backgroundImage: "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)", backgroundSize: "100px 100px", transform: "skewY(-10deg) scale(1.5)" }} className="absolute -inset-[30vh] opacity-[0.02] z-10 border-[20vh] border-transparent" />;
    }
    if (type === "smoke") {
        return <motion.div style={{ y }} className="absolute -inset-[30vh] opacity-[0.15] z-10 bg-[radial-gradient(circle_at_center,rgba(255,0,0,0.5)_0%,transparent_50%)] blur-[100px]" />;
    }
    if (type === "lines") {
        return <motion.div style={{ y }} className="absolute -inset-[30vh] z-10 flex justify-center gap-[15vw] opacity-[0.05]"><div className="w-[1px] h-full bg-black" /><div className="w-[1px] h-full bg-black" /><div className="w-[1px] h-full bg-black" /><div className="w-[1px] h-full bg-black" /></motion.div>;
    }
    return <motion.div style={{ y, backgroundImage: "radial-gradient(circle, #888 1px, transparent 1px)", backgroundSize: "10px 10px" }} className="absolute -inset-[30vh] opacity-[0.2] z-10 border-[20vh] border-transparent mix-blend-multiply" />;
}

function FinalEvolution({ total, progress }: { total: number, progress: MotionValue<number> }) {
    const start = total / (total + 1);
    const end = 1.0;

    const opacity = useTransform(progress, [start, start + 0.05], [0, 1]);
    const lineScale = useTransform(progress, [start, end], [0, 1]);
    const finalY = useTransform(progress, [start, end], ["30vh", "0vh"]);

    return (
        <motion.div style={{ opacity }} className="absolute inset-0 bg-white flex flex-col items-center justify-center pointer-events-none z-40 overflow-hidden">
            <motion.div
                style={{ scaleY: lineScale, transformOrigin: "top center" }}
                className="absolute top-0 w-[2px] h-full bg-black shadow-[0_0_30px_5px_rgba(0,0,0,0.1)] z-0"
            />

            <div className="absolute inset-0 flex flex-col items-center justify-around py-[10vh] z-10 mix-blend-multiply opacity-15">
                {STAGES.map((s, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={i} src={s.img} onError={(e) => { e.currentTarget.src = s.fallback; }} alt={s.id} className="h-[12vh] md:h-[18vh] object-contain filter grayscale" />
                ))}
            </div>

            <motion.div
                style={{ y: finalY }}
                className="z-20 mt-auto mb-[15vh] flex flex-col items-center pointer-events-auto"
            >
                <h1 className="text-4xl md:text-7xl lg:text-[7rem] font-bold uppercase tracking-tighter text-black drop-shadow-[0_10px_40px_rgba(255,255,255,0.8)] text-center bg-white/40 px-8 py-4 backdrop-blur-sm rounded-3xl mb-8">
                    Driven by <br />Evolution.
                </h1>

                <a href="/" className="px-8 py-4 bg-black text-white hover:text-black hover:bg-transparent border border-black transition-colors rounded uppercase font-mono text-[10px] md:text-xs font-bold tracking-[0.2em] shadow-lg">
                    Return to Studio
                </a>
            </motion.div>
        </motion.div>
    );
}
