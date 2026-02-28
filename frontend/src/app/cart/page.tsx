"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Trash2, ShieldCheck } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Dummy data for the cart to look populated
const CART_ITEMS = [
    {
        id: 1,
        name: "911 GT2 RS Clubsport",
        color: "Guards Red",
        price: "478,000",
        image: "/images/splash.png",
        category: "Vehicle Configuration"
    },
    {
        id: 2,
        name: "Porsche Design Chronograph 1",
        color: "Titanium Black",
        price: "8,850",
        image: "/images/logo.png",
        category: "Accessories"
    }
];

export default function CartPage() {
    return (
        <main className="w-full min-h-screen bg-[#f8f6f3] text-[#1a1714] flex flex-col relative">
            <Navbar />

            <div className="flex-1 w-full max-w-7xl mx-auto px-6 md:px-16 pt-32 pb-24">

                {/* Header */}
                <div className="flex flex-col mb-16">
                    <Link href="/" className="flex items-center gap-2 text-[#8c8882] hover:text-porsche-red transition-colors w-fit mb-8 font-mono text-xs uppercase tracking-widest">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Studio
                    </Link>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-bold uppercase tracking-tighter"
                    >
                        Your Cart
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="w-full h-px bg-black/10 mt-8"
                    />
                </div>

                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Cart Items */}
                    <motion.div
                        className="flex-1 flex flex-col gap-8"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        {CART_ITEMS.map((item) => (
                            <div key={item.id} className="flex flex-col md:flex-row gap-8 items-center bg-white rounded-2xl p-6 shadow-sm border border-black/[0.03]">
                                <div className="w-full md:w-48 h-32 bg-[#ede9e3] rounded-xl flex items-center justify-center p-4">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-contain filter " />
                                </div>

                                <div className="flex-1 flex flex-col gap-2 w-full">
                                    <span className="font-mono text-[10px] text-[#8c8882] tracking-[0.2em] uppercase">{item.category}</span>
                                    <h3 className="text-xl font-bold uppercase tracking-tight">{item.name}</h3>
                                    <p className="text-sm text-[#8c8882]">Color: {item.color}</p>
                                    <div className="text-xl font-medium mt-2">${item.price}</div>
                                </div>

                                <button className="text-[#8c8882] hover:text-porsche-red transition-colors self-end md:self-auto p-2">
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                    </motion.div>

                    {/* Order Summary Checkout */}
                    <motion.div
                        className="w-full lg:w-[400px]"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <div className="bg-[#1a1714] text-white rounded-2xl p-8 flex flex-col gap-6 sticky top-32">
                            <h2 className="text-2xl font-bold uppercase tracking-tighter">Order Summary</h2>

                            <div className="flex flex-col gap-4 font-light text-[#d4cfc8] border-b border-white/10 pb-6">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span>$486,850</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Estimated Tax</span>
                                    <span>Calculated at checkout</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Shipping & Handling</span>
                                    <span>Complimentary</span>
                                </div>
                            </div>

                            <div className="flex justify-between items-end text-white">
                                <span className="uppercase text-sm tracking-widest font-mono text-[#8c8882]">Total</span>
                                <span className="text-4xl font-bold tracking-tighter">$486,850</span>
                            </div>

                            <button className="w-full py-4 mt-4 bg-porsche-red text-white uppercase tracking-[0.2em] text-xs font-semibold rounded hover:bg-[#ff3350] transition-colors shadow-lg shadow-porsche-red/20">
                                Proceed to Checkout
                            </button>

                            <div className="flex items-center gap-3 text-[#8c8882] text-xs mt-4 justify-center">
                                <ShieldCheck className="w-4 h-4" />
                                <span>Secure encrypted transaction</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
