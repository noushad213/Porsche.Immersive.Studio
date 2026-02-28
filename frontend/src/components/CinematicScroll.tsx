"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

// Note: For the MVP, we need a folder of image frames. 
// We will assume they are located in /public/frames/frame_0001.webp etc.
const FRAME_COUNT = 150; // Adjust based on actual supplied frames

export default function CinematicScroll() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);

    // 1. Preload images
    useEffect(() => {
        // In a real scenario, these would point to actual rendered frames
        // For now we will set up the logic that expects them.
        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new Image();
            // Zero-padding format like frame_001.webp
            const num = i.toString().padStart(3, "0");
            // Using a placeholder generated image URL for now since we lack actual frames
            img.src = `https://picsum.photos/1920/1080?random=${i}`; // REPLACE THIS LINE when frames are added to /public
            imagesRef.current.push(img);
        }
    }, []);

    // 2. Setup GSAP ScrollTrigger to draw to canvas
    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) return;

        // Set canvas dimensions
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        // Draw first frame when loaded
        const render = (index: number) => {
            const img = imagesRef.current[index];
            if (img && img.complete) {
                // Draw image covering the whole canvas (object-fit: cover equivalent)
                const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
                const x = (canvas.width / 2) - (img.width / 2) * scale;
                const y = (canvas.height / 2) - (img.height / 2) * scale;
                ctx.clearRect(0, 0, canvas.width, canvas.height); // clear previous
                ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
            }
        };

        // Attempt initial render
        setTimeout(() => {
            render(0);
        }, 500); // Small delay to ensure first image loaded from fast remote

        // GSAP Scroll animation
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "+=400%", // Scroll distance (4x screen height)
                scrub: 0.5, // Smooth scrubbing
                pin: true, // Pin the canvas while scrolling
            }
        });

        // Animate an object that holds our frame index
        const playhead = { frame: 0 };
        tl.to(playhead, {
            frame: FRAME_COUNT - 1,
            snap: "frame",
            ease: "none",
            onUpdate: () => render(Math.round(playhead.frame))
        });

        // Text Overlays mapped to specific scroll points inside this timeline
        // Example: Show 'Aerodynamics' between 20% and 40% of the timeline

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current && imagesRef.current[0]) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
            }
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div ref={containerRef} className="relative w-full h-screen bg-black overflow-hidden">
            {/* Canvas Layer */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full z-0 object-cover opacity-80"
            />

            {/* Overlay darkening gradient for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black z-0 pointer-events-none" />

            {/* HTML Text Overlays - Managed by CSS/framer-motion based on scroll position in a more advanced setup, 
          but for MVP we can use simple sticky sections overlaying the pinned canvas. */}

            {/* Scroll Sections */}
            <div className="absolute inset-0 z-10 w-full h-full pointer-events-none">
                {/* We will add specific overlay text components here that fade in based on GSAP ScrollTrigger */}
                <div className="absolute bottom-20 left-10 md:left-20 max-w-lg" id="text-overlay-1">
                    <h3 className="text-3xl md:text-5xl font-bold uppercase text-white mb-4">Aerodynamics</h3>
                    <p className="text-gray-400 font-light">
                        Every curve sculpted by the wind. The active rear wing adapts
                        in milliseconds to provide maximum downforce when you need it most.
                    </p>
                </div>
            </div>
        </div>
    );
}
