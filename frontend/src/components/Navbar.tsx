"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Heart, Menu, X } from "lucide-react";
import Link from "next/link";
import { useShop } from "@/context/ShopContext";

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { cartItems } = useShop();

    // Prevent hydration mismatch by rendering 0 initially on server
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        const timer = setTimeout(() => setMounted(true), 0);
        return () => clearTimeout(timer);
    }, []);

    return (
        <>
            {/* Top Navigation Overlay */}
            <motion.nav
                className="absolute top-0 w-full px-6 py-8 flex justify-between items-center z-50 pointer-events-auto"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
            >
                {/* Brand Logo */}
                <Link href="/" className="font-mono text-xs tracking-widest text-[#1a1714] uppercase hover:text-porsche-red transition-colors z-50">
                    Porsche.Studio
                </Link>

                {/* Right side icons */}
                <div className="flex items-center gap-6 z-50">
                    <Link href="/wishlist" className="text-[#2a2724] hover:text-porsche-red transition-colors">
                        <Heart className="w-5 h-5" strokeWidth={1.5} />
                    </Link>
                    <Link href="/cart" className="text-[#2a2724] hover:text-porsche-red transition-colors relative">
                        <ShoppingCart className="w-5 h-5" strokeWidth={1.5} />
                        {mounted && cartItems.length > 0 && (
                            <motion.span
                                key={cartItems.length}
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="absolute -top-1 -right-2 bg-porsche-red text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold"
                            >
                                {cartItems.length}
                            </motion.span>
                        )}
                    </Link>
                    <div className="w-px h-6 bg-black/10 mx-2"></div>
                    <button
                        onClick={() => setIsMenuOpen(true)}
                        className="text-[#2a2724] hover:text-porsche-red transition-colors flex items-center gap-2 uppercase font-mono text-xs tracking-widest"
                    >
                        <Menu className="w-5 h-5" strokeWidth={1.5} />
                        <span className="hidden md:inline">Menu</span>
                    </button>
                </div>
            </motion.nav>

            {/* Menu Drawer Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.5 }}
                            className="fixed inset-0 bg-[#f8f6f3]/80 backdrop-blur-md z-[60]"
                            onClick={() => setIsMenuOpen(false)}
                        />

                        {/* Drawer Panel */}
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 h-full w-full sm:w-[500px] bg-[#1a1714] text-white z-[70] p-12 flex flex-col shadow-[-20px_0_60px_-15px_rgba(0,0,0,0.3)]"
                        >
                            <div className="flex justify-between items-center mb-16">
                                <span className="font-mono text-xs tracking-widest text-[#8c8882] uppercase">Menu</span>
                                <button
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-white hover:text-porsche-red transition-colors"
                                >
                                    <X className="w-8 h-8" strokeWidth={1} />
                                </button>
                            </div>

                            <nav className="flex flex-col gap-6 font-bold text-4xl sm:text-5xl uppercase tracking-tighter">
                                <Link onClick={() => setIsMenuOpen(false)} href="/" className="hover:text-porsche-red transition-colors hover:translate-x-4 duration-300">Home</Link>
                                <Link onClick={() => setIsMenuOpen(false)} href="/models" className="hover:text-porsche-red transition-colors hover:translate-x-4 duration-300 relative group">
                                    Models
                                    <span className="absolute top-1/2 -translate-y-1/2 -right-8 opacity-0 group-hover:opacity-100 group-hover:right-0 font-mono text-xs text-[#8c8882] tracking-widest transition-all duration-300">New</span>
                                </Link>
                                <Link onClick={() => setIsMenuOpen(false)} href="/parts" className="hover:text-porsche-red transition-colors hover:translate-x-4 duration-300">Buy Parts</Link>
                                <Link onClick={() => setIsMenuOpen(false)} href="/services" className="hover:text-porsche-red transition-colors hover:translate-x-4 duration-300">Services</Link>
                                <Link onClick={() => setIsMenuOpen(false)} href="/journey" className="hover:text-porsche-red transition-colors hover:translate-x-4 duration-300">Heritage</Link>
                            </nav>

                            <div className="mt-auto flex flex-col gap-8">
                                <div className="grid grid-cols-2 gap-4 font-mono text-xs text-[#8c8882] uppercase tracking-[0.2em]">
                                    <Link onClick={() => setIsMenuOpen(false)} href="/wishlist" className="hover:text-white transition-colors">Wishlist</Link>
                                    <Link onClick={() => setIsMenuOpen(false)} href="/cart" className="hover:text-white transition-colors">Cart</Link>
                                    <a href="#" className="hover:text-white transition-colors">Contact</a>
                                    <a href="#" className="hover:text-white transition-colors">Dealer Search</a>
                                </div>

                                <div className="border-t border-white/10 pt-8 flex justify-between items-center font-mono text-[10px] text-white/30 uppercase tracking-widest">
                                    <span>© 2025 Porsche Studio</span>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
