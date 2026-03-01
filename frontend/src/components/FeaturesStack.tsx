"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const CARDS = [
    {
        id: "chapter-1",
        title: "Chapter 1: The Origin",
        subtitle: "Porsche Company",
        description: "Founded in Stuttgart, our journey began with a singular vision: to build the perfect sports car. A legacy of precision engineering and unparalleled design.",
        image: "/images/logo.png",
        color: "bg-gradient-to-br from-[#1c1917] to-[#0c0a09]",
        textColor: "text-white",
        imageRight: false,
    },
    {
        id: "chapter-2",
        title: "Chapter 2: Pure Performance",
        subtitle: "Sports & Luxury",
        description: "Melding track-ready performance with everyday luxury. Every curve and every gear shift is meticulously designed to deliver an unforgettable driving experience.",
        image: "/images/sports.png",
        color: "bg-gradient-to-br from-[#e11d48] to-[#9f1239]",
        textColor: "text-white",
        imageRight: true,
    },
    {
        id: "chapter-3",
        title: "Chapter 3: The Evolution",
        subtitle: "Embracing the Future",
        description: "From combustion engines to the electric soul, our heritage evolves. Relentless innovation drives us forward into a new era of sustainable mobility.",
        image: "/images/splash.png",
        color: "bg-gradient-to-br from-[#fdfbf7] to-[#e7e5e4]",
        textColor: "text-black",
        imageRight: false,
    }
];

export default function FeaturesStack() {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <section ref={containerRef} className="relative h-[300vh] w-full bg-[#f8f6f3]">
            <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
                {CARDS.map((card, index) => (
                    <Card
                        key={card.id}
                        card={card}
                        index={index}
                        total={CARDS.length}
                        progress={smoothProgress}
                    />
                ))}
            </div>
        </section>
    );
}

function Card({ card, index, total, progress }: {
    card: typeof CARDS[0],
    index: number,
    total: number,
    progress: any
}) {
    const start = index / total;
    const end = 1;

    const y = useTransform(
        progress,
        [start - 0.1, start],
        index === 0 ? ["0%", "0%"] : ["100%", "0%"]
    );

    const nextStart = (index + 1) / total;
    const scale = useTransform(
        progress,
        [nextStart - 0.05, nextStart + 0.05],
        [1, 0.9 - (index * 0.02)]
    );

    const flexDirectionClass = card.imageRight ? "flex-col md:flex-row-reverse" : "flex-col md:flex-row";

    return (
        <motion.div
            style={{
                y: index === 0 ? 0 : y,
                scale,
                zIndex: index,
            }}
            className={`absolute w-[90vw] md:w-[70vw] max-w-6xl h-[65vh] md:h-[60vh] lg:h-[70vh] ${card.color} rounded-[40px] shadow-2xl overflow-hidden flex ${flexDirectionClass} border border-black/5`}
        >
            {/* Content Area */}
            <div className={`flex-1 p-8 md:p-12 lg:p-16 flex flex-col justify-center ${card.textColor}`}>
                <motion.span
                    initial={{ opacity: 0, x: card.imageRight ? 20 : -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="font-mono text-xs uppercase tracking-[0.3em] mb-4 opacity-70 font-bold"
                >
                    {card.subtitle}
                </motion.span>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter mb-6 leading-none">
                    {card.title}
                </h2>
                <p className="text-sm md:text-base lg:text-lg opacity-80 leading-relaxed max-w-lg">
                    {card.description}
                </p>

                <div className="mt-8 flex gap-4">
                    <a
                        href="https://www.porsche.com/international/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-block px-6 py-3 md:px-8 md:py-4 rounded-full font-mono text-[10px] md:text-xs uppercase tracking-widest border transition-all duration-300 shadow-sm ${card.textColor === "text-white" ? "border-white/20 hover:bg-white hover:text-black" : "border-black/20 hover:bg-black hover:text-white"}`}
                    >
                        Explore More
                    </a>
                </div>
            </div>

            {/* Image Area */}
            <div className="flex-1 relative overflow-hidden flex items-center justify-center p-8 bg-black/5">
                <motion.img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-contain filter drop-shadow-2xl"
                    style={{
                        scale: useTransform(progress, [start, start + 0.2], [1.1, 1])
                    }}
                />
            </div>

            {/* Overlay Dimmer */}
            <motion.div
                style={{ opacity: useTransform(progress, [nextStart, nextStart + 0.1], [0, 0.4]) }}
                className="absolute inset-0 bg-black pointer-events-none"
            />
        </motion.div>
    );
}
