"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, HeartPulse } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const WISHLIST_ITEMS = [
    {
        id: 1,
        name: "718 Cayman GT4 RS",
        color: "Arctic Grey",
        price: "160,700",
        image: "/images/sports.png",
        status: "Available for Configure"
    }
];

export default function WishlistPage() {
    return (
        <main className="w-full min-h-screen bg-[#f8f6f3] text-[#1a1714] flex flex-col relative">
            <Navbar />

            <div className="flex-1 w-full max-w-7xl mx-auto px-6 md:px-16 pt-32 pb-48">

                {/* Header */}
                <div className="flex flex-col mb-16">
                    <Link href="/" className="flex items-center gap-2 text-[#8c8882] hover:text-porsche-red transition-colors w-fit mb-8 font-mono text-xs uppercase tracking-widest">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Studio
                    </Link>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-4"
                    >
                        <HeartPulse className="w-10 h-10 md:w-16 md:h-16 text-porsche-red" strokeWidth={1.5} />
                        <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter">
                            Wishlist
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="w-full h-px bg-black/10 mt-8"
                    />
                </div>

                {/* Items Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    {WISHLIST_ITEMS.map((item) => (
                        <div key={item.id} className="group flex flex-col items-center bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-black/[0.03] hover:shadow-[0_8px_40px_rgb(200,16,46,0.08)] hover:-translate-y-1 transition-all duration-500 cursor-pointer">
                            <div className="w-full h-48 bg-[#ede9e3] rounded-xl flex items-center justify-center p-6 mb-8 group-hover:bg-[#f8f6f3] transition-colors relative overflow-hidden">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-[120%] rotate-3 group-hover:rotate-0 group-hover:scale-110 object-contain transition-transform duration-700 ease-out z-10"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            </div>

                            <div className="flex flex-col gap-2 w-full">
                                <span className="font-mono text-[10px] text-porsche-red tracking-[0.2em] uppercase">{item.status}</span>
                                <h3 className="text-2xl font-bold uppercase tracking-tighter leading-none">{item.name}</h3>
                                <p className="text-sm text-[#8c8882] font-medium mt-1">Starting at ${item.price}</p>
                            </div>

                            <div className="w-full mt-8 flex justify-between items-center bg-[#f8f6f3] p-4 rounded-lg group-hover:bg-black group-hover:text-white transition-colors duration-300">
                                <span className="text-xs uppercase tracking-widest font-mono font-bold">Configure</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    ))}

                    {/* Add More Placeholder */}
                    <Link href="/models" className="group flex flex-col items-center justify-center bg-white/50 border-2 border-dashed border-[#d4cfc8] rounded-2xl p-8 hover:border-porsche-red hover:bg-white transition-colors cursor-pointer min-h-[400px]">
                        <div className="w-16 h-16 rounded-full bg-[#ede9e3] flex items-center justify-center mb-6 group-hover:bg-porsche-red/10 group-hover:scale-110 transition-all duration-300">
                            <ArrowRight className="w-6 h-6 text-[#8c8882] group-hover:text-porsche-red transition-colors" />
                        </div>
                        <h3 className="text-xl font-bold uppercase tracking-tight text-[#8c8882] group-hover:text-[#1a1714] transition-colors">Discover Models</h3>
                        <p className="text-xs text-[#8c8882] uppercase tracking-[0.2em] mt-2 font-mono">Build your dream</p>
                    </Link>
                </motion.div>
            </div>

            <Footer />
        </main>
    );
}
