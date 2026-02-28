"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const CARDS = [
    {
        title: "Driven by Precision",
        subtitle: "About The Studio",
        text: "Porsche Studio is an immersive digital space designed to bring the heritage and engineering excellence of Porsche to you. We craft experiences that mirror the precision of our machines.",
        accent: "bg-[#e01535]",
        image: "/images/logo.png"
    },
    {
        title: "The Sports Car Soul",
        subtitle: "Motorsport Heritage",
        text: "Born on the track, built for the road. The unapologetic roar of the flat-six engine. Decades of motorsport dominance distilled into street-legal masterpieces.",
        accent: "bg-[#8c8882]",
        image: "/images/sports.png"
    },
    {
        title: "The Electric Future",
        subtitle: "Taycan & Beyond",
        text: "Pioneering the next chapter of mobility without sacrificing the soul of a sports car. Blending sustainable technology with visceral, electric performance.",
        accent: "bg-[#1a1714]",
        image: "/images/splash.png"
    }
];

export default function StoryStack() {
    const container = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start start", "end end"]
    });

    return (
        <section ref={container} className="relative w-full bg-[#f8f6f3]" style={{ height: `${CARDS.length * 100}vh` }}>
            {/* Sticky container that holds the cards as you scroll */}
            <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
                {CARDS.map((card, i) => {
                    const targetScale = 1 - ((CARDS.length - 1 - i) * 0.04);
                    return (
                        <Card
                            key={i}
                            i={i}
                            card={card}
                            progress={scrollYProgress}
                            targetScale={targetScale}
                            total={CARDS.length}
                        />
                    );
                })}
            </div>
        </section>
    );
}

function Card({ i, card, progress, targetScale, total }: any) {
    // Each card hits the "top" (starts to shrink) sequentially based on its index
    const range = [i / total, 1];

    // Scale down the card as we scroll past it
    const scale = useTransform(progress, range, [1, targetScale]);

    // Push the card slightly up visually to create the stacking layering effect
    const cardY = useTransform(progress, range, ["0vh", `-${(total - i) * 2}vh`]);

    // Also push it down initially so it slides up from the bottom (standard scroll reveal)
    const initialY = useTransform(
        progress,
        [Math.max(0, (i - 1) / total), i / total], // Comes in during the previous card's scroll
        ["100vh", "0vh"]
    );

    // Combine initial slide-up with the subsequent slight slide-up during stacking
    const y = i === 0 ? cardY : useTransform(progress, (p: number) => {
        if (p < i / total) return initialY.get();
        return cardY.get();
    });

    return (
        <motion.div
            className="absolute flex items-center justify-center w-full"
            style={{
                top: `calc(10vh + ${i * 40}px)`, // Offsets each card slightly down to show the stack tops
                scale,
                y,
                zIndex: i,
                transformOrigin: "top center"
            }}
        >
            <div className={`relative w-[90vw] max-w-5xl h-[70vh] rounded-[2rem] bg-white border-2 border-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col p-10 md:p-16 ${i === 1 ? 'md:flex-row-reverse' : 'md:flex-row'}`}>

                {/* Subtle grid texture to match the premium theme */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "linear-gradient(#2a2724 1px, transparent 1px), linear-gradient(90deg, #2a2724 1px, transparent 1px)", backgroundSize: "48px 48px" }}></div>

                <div className={`relative z-10 w-full md:w-1/2 flex flex-col justify-center h-full ${i === 1 ? 'pl-8' : 'pr-8'}`}>
                    <div className="flex items-center gap-3 mb-6">
                        <span className={`w-3 h-3 rounded-full ${card.accent}`}></span>
                        <span className="font-mono text-[#8c8882] text-xs uppercase tracking-[0.3em] font-medium">Chapter 0{i + 1} // {card.subtitle}</span>
                    </div>

                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tighter text-[#1a1714] leading-[0.9] mb-6">
                        {card.title}
                    </h2>

                    <p className="text-[#8c8882] text-base md:text-lg max-w-md font-light leading-relaxed">
                        {card.text}
                    </p>
                </div>

                {/* Abstract/Image placeholder Side */}
                <div className="relative z-10 w-full md:w-1/2 h-full mt-8 md:mt-0 bg-[#ede9e3] rounded-3xl flex items-center justify-center group">
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#e01535]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-[1.5s] rounded-3xl"></div>
                    <img
                        src={card.image}
                        alt={card.title}
                        className="w-[120%] lg:w-[130%] max-w-none object-contain group-hover:scale-105 transition-transform duration-[2s] ease-out drop-shadow-2xl relative z-10"
                    />
                </div>
            </div>
        </motion.div>
    );
}
