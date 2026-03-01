"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Trash2, ShieldCheck, ShoppingBag } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useShop } from "@/context/ShopContext";

function AnimatedPrice({ value }: { value: number }) {
    const { useSpring, useTransform } = require("framer-motion");
    const { useEffect } = require("react");

    const spring = useSpring(value, { mass: 0.8, stiffness: 75, damping: 15 });
    const display = useTransform(spring, (current: number) => `$${Math.round(current).toLocaleString()}`);

    useEffect(() => {
        spring.set(value);
    }, [value, spring]);

    return <motion.span>{display}</motion.span>;
}

export default function CartPage() {
    const { cartItems, removeFromCart, cartTotal } = useShop();

    return (
        <main className="w-full min-h-screen bg-[#f8f6f3] text-[#1a1714] flex flex-col relative">
            <Navbar />

            <div className="flex-1 w-full max-w-7xl mx-auto px-6 md:px-16 pt-32 pb-24">

                {/* Header */}
                <div className="flex flex-col mb-16">
                    <Link href="/parts" className="flex items-center gap-2 text-[#8c8882] hover:text-porsche-red transition-colors w-fit mb-8 font-mono text-xs uppercase tracking-widest">
                        <ArrowLeft className="w-4 h-4" />
                        Continue Shopping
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
                        {cartItems.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-black/[0.03] shadow-sm">
                                <ShoppingBag className="w-16 h-16 text-[#d4cfc8] mb-6" strokeWidth={1} />
                                <h3 className="text-2xl font-bold uppercase tracking-tight text-[#8c8882]">Your Cart is Empty</h3>
                                <Link href="/parts" className="mt-6 px-8 py-3 bg-black text-white hover:bg-porsche-red transition-colors rounded uppercase font-mono text-xs font-bold tracking-widest">
                                    Browse Parts
                                </Link>
                            </div>
                        ) : (
                            cartItems.map((item, index) => (
                                <div key={`${item.id}-${index}`} className="flex flex-col md:flex-row gap-8 items-center bg-white rounded-2xl p-6 shadow-sm border border-black/[0.03]">
                                    <div className="w-full md:w-32 h-24 bg-[#ede9e3] rounded-xl flex items-center justify-center overflow-hidden">
                                        {item.image ? (
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover filter" />
                                        ) : (
                                            <span className="font-mono text-[8px] text-[#8c8882] uppercase tracking-widest">Part</span>
                                        )}
                                    </div>

                                    <div className="flex-1 flex flex-col gap-1 w-full">
                                        <span className="font-mono text-[10px] text-[#8c8882] tracking-[0.2em] uppercase">{item.category}</span>
                                        <h3 className="text-lg font-bold uppercase tracking-tight leading-tight">{item.name}</h3>
                                        {item.color && <p className="text-xs text-[#8c8882] mt-1">Color: {item.color}</p>}
                                        <div className="text-lg font-medium mt-2">${item.price.toLocaleString()}</div>
                                    </div>

                                    <button
                                        onClick={() => removeFromCart(index)}
                                        className="text-[#8c8882] hover:text-porsche-red transition-colors self-end md:self-auto p-2"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            ))
                        )}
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
                                    <span><AnimatedPrice value={cartTotal} /></span>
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
                                <span className="text-3xl font-bold tracking-tighter"><AnimatedPrice value={cartTotal} /></span>
                            </div>

                            <button className={`w-full py-4 mt-4 uppercase tracking-[0.2em] text-xs font-semibold rounded shadow-lg transition-colors ${cartItems.length > 0 ? 'bg-porsche-red text-white hover:bg-[#ff3350] shadow-porsche-red/20' : 'bg-white/10 text-white/30 cursor-not-allowed shadow-none'}`} disabled={cartItems.length === 0}>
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
