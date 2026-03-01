"use client";

import dynamic from "next/dynamic";

const StoryStack = dynamic(() => import("@/components/StoryStack"), { ssr: false });
const Navbar = dynamic(() => import("@/components/Navbar"), { ssr: false });
const Footer = dynamic(() => import("@/components/Footer"), { ssr: false });

export default function JourneyPage() {
    return (
        <main className="w-full min-h-screen bg-white text-black relative selection:bg-porsche-red selection:text-white">
            <Navbar />
            <StoryStack />
            <Footer />
        </main>
    );
}
