"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";

import SplashScreen from "@/components/SplashScreen";
import Hero from "@/components/Hero";
import StoryStack from "@/components/StoryStack";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  const handleRestart = () => {
    setIsLoading(true);
  };

  return (
    <main className="w-full min-h-screen bg-background text-foreground relative selection:bg-porsche-red selection:text-white">
      <AnimatePresence mode="wait">
        {isLoading && (
          <SplashScreen key="splash" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <>
          <Navbar />
          <Hero onReplay={handleRestart} />
          <StoryStack />
          <Footer />
        </>
      )}
    </main>
  );
}
