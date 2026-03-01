"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, HeartPulse, Trash2 } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useShop } from "@/context/ShopContext";

export default function WishlistPage() {
    const { wishlistItems, removeFromWishlist } = useShop();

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
                {wishlistItems.length === 0 ? (
                    <div className="w-full flex flex-col items-center justify-center py-24 mb-10">
                        <HeartPulse className="w-16 h-16 text-[#d4cfc8] mb-6" strokeWidth={1} />
                        <h3 className="text-2xl font-bold uppercase tracking-tight text-[#8c8882]">No Saved Items</h3>
                        <p className="text-sm text-[#8c8882] mt-2 mb-8 text-center max-w-md">Your wishlist is currently empty. Explore our parts catalog or models to save your favorites here.</p>
                        <div className="flex gap-4">
                            <Link href="/models" className="px-8 py-3 bg-black text-white hover:bg-porsche-red transition-colors rounded uppercase font-mono text-xs font-bold tracking-widest">
                                Explore Models
                            </Link>
                            <Link href="/parts" className="px-8 py-3 bg-white text-black border border-black/10 hover:border-black transition-colors rounded uppercase font-mono text-xs font-bold tracking-widest">
                                Browse Parts
                            </Link>
                        </div>
                    </div>
                ) : (
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        {wishlistItems.map((item, index) => (
                            <div key={`${item.id}-${index}`} className="group flex flex-col items-center bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-black/[0.03] hover:shadow-[0_8px_40px_rgb(200,16,46,0.08)] hover:-translate-y-1 transition-all duration-500 cursor-pointer relative">

                                <button
                                    onClick={(e) => { e.preventDefault(); removeFromWishlist(index); }}
                                    className="absolute top-6 right-6 z-20 text-[#d4cfc8] hover:text-porsche-red transition-colors"
                                    title="Remove from Wishlist"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </button>

                                <div className="w-full h-48 bg-[#ede9e3] rounded-xl flex items-center justify-center p-6 mb-8 group-hover:bg-[#f8f6f3] transition-colors relative overflow-hidden">
                                    {item.image ? (
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-[120%] object-contain scale-100 group-hover:scale-110 transition-transform duration-700 ease-out z-10"
                                        />
                                    ) : (
                                        <span className="font-mono text-[10px] text-[#8c8882] tracking-[0.2em] uppercase">No Image Available</span>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                </div>

                                <div className="flex flex-col gap-2 w-full">
                                    <span className="font-mono text-[10px] text-porsche-red tracking-[0.2em] uppercase">{item.category}</span>
                                    <h3 className="text-xl font-bold uppercase tracking-tighter leading-tight">{item.name}</h3>
                                    <p className="text-sm text-[#8c8882] font-medium mt-1">${item.price.toLocaleString()}</p>
                                </div>

                                <Link href={item.category === "Vehicle Configuration" ? "/models" : "/parts"} className="w-full mt-8 flex justify-between items-center bg-[#f8f6f3] p-4 rounded-lg group-hover:bg-black group-hover:text-white transition-colors duration-300">
                                    <span className="text-xs uppercase tracking-widest font-mono font-bold">Options</span>
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        ))}

                        {/* Add More Placeholder */}
                        <Link href="/models" className="group flex flex-col items-center justify-center bg-white/50 border-2 border-dashed border-[#d4cfc8] rounded-2xl p-8 hover:border-porsche-red hover:bg-[#fcfbf9] transition-colors cursor-pointer min-h-[400px]">
                            <div className="w-16 h-16 rounded-full bg-[#ede9e3] flex items-center justify-center mb-6 group-hover:bg-porsche-red/10 group-hover:scale-110 transition-all duration-300">
                                <ArrowRight className="w-6 h-6 text-[#8c8882] group-hover:text-porsche-red transition-colors" />
                            </div>
                            <h3 className="text-xl font-bold uppercase tracking-tight text-[#8c8882] group-hover:text-[#1a1714] transition-colors">Discover More</h3>
                            <p className="text-[10px] text-[#8c8882] uppercase tracking-[0.2em] mt-2 font-mono">Build your dream</p>
                        </Link>
                    </motion.div>
                )}
            </div>

            <Footer />
        </main>
    );
}
