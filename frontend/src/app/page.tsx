"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";

import dynamic from "next/dynamic";

const SplashScreen = dynamic(() => import("@/components/SplashScreen"), { ssr: false });
const Hero = dynamic(() => import("@/components/Hero"), { ssr: false });
const FeaturesStack = dynamic(() => import("@/components/FeaturesStack"), { ssr: false });
const Footer = dynamic(() => import("@/components/Footer"), { ssr: false });
const Navbar = dynamic(() => import("@/components/Navbar"), { ssr: false });

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem("splashShown")) {
      setIsLoading(false);
    }
  }, []);

  const handleRestart = () => {
    sessionStorage.removeItem("splashShown");
    setIsLoading(true);
  };

  const handleSplashComplete = () => {
    sessionStorage.setItem("splashShown", "true");
    setIsLoading(false);
  };

  return (
    <main className="w-full min-h-screen bg-background text-foreground relative selection:bg-porsche-red selection:text-white">
      <AnimatePresence mode="wait">
        {isLoading && (
          <SplashScreen key="splash" onComplete={handleSplashComplete} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <>
          <Navbar />
          <Hero onReplay={handleRestart} />
          <FeaturesStack />
          <Footer />
        </>
      )}
    </main>
  );
}
