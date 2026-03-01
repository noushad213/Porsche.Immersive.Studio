"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ShoppingBag, Check } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useShop, ShopItem } from "@/context/ShopContext";

const PARTS: ShopItem[] = [
    { id: "p1", name: "Porsche Tequipment Car Cover", price: 350, category: "Exterior", image: "/cart/cover.webp" },
    { id: "p2", name: "Centerlock Wheel Set (Forged)", price: 8500, category: "Performance", image: "/cart/tire.webp" },
    { id: "p3", name: "Carbon Fiber Winglets", price: 1200, category: "Aerodynamics", image: "/cart/wing.jpg" },
    { id: "p4", name: "Titanium Exhaust Tips", price: 950, category: "Exhaust", image: "/cart/flare rounf.jpg" },
    { id: "p5", name: "Sport Chrono Stopwatch Dial", price: 420, category: "Interior", image: "/cart/Porsche-Sport-Chrono-Dial-Gauge-Face-Heuer-White.jpg" },
    { id: "p6", name: "Porsche Crest Valve Caps", price: 55, category: "Accessories", image: "/cart/shopping.webp" },
];

export default function PartsPage() {
    const { addToCart } = useShop();

    const handleAddToCart = (part: ShopItem, qty: number) => {
        // Add the item to the cart 'qty' times
        for (let i = 0; i < qty; i++) {
            // We append a random hash to the id to ensure React has unique keys in the CartPage
            addToCart({ ...part, id: part.id + "-" + Date.now() + "-" + i });
        }
    };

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
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-4"
                    >
                        <ShoppingBag className="w-10 h-10 md:w-16 md:h-16 text-porsche-red" strokeWidth={1.5} />
                        <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter">
                            Genuine Parts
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
                    {PARTS.map((part) => (
                        <PartCard key={part.id} part={part} onAddToCart={handleAddToCart} />
                    ))}
                </motion.div>
            </div>

            <Footer />
        </main>
    );
}

function PartCard({ part, onAddToCart }: { part: ShopItem, onAddToCart: (item: ShopItem, qty: number) => void }) {
    const [quantity, setQuantity] = useState(1);
    const [addedStatus, setAddedStatus] = useState(false);

    const handleAdd = () => {
        onAddToCart(part, quantity);
        setAddedStatus(true);
        setTimeout(() => setAddedStatus(false), 2000);
        setQuantity(1); // Reset quantity upon adding
    };

    return (
        <div className="group flex flex-col bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-black/[0.03] hover:shadow-[0_8px_40px_rgb(200,16,46,0.08)] hover:-translate-y-1 transition-all duration-500">
            {/* Blank image placeholder */}
            <div className="w-full h-48 bg-[#ede9e3] rounded-xl flex items-center justify-center mb-6 overflow-hidden">
                {part.image ? (
                    <img src={part.image} alt={part.name} className="w-full h-full object-cover" />
                ) : (
                    <span className="font-mono text-[10px] text-[#8c8882] tracking-[0.2em] uppercase">No Image Available</span>
                )}
            </div>

            <div className="flex flex-col gap-2 flex-1">
                <span className="font-mono text-[10px] text-porsche-red tracking-[0.2em] uppercase">{part.category}</span>
                <h3 className="text-2xl font-bold uppercase tracking-tighter leading-[1.1]">{part.name}</h3>
                <div className="text-lg font-medium mt-auto pt-4">${(part.price * quantity).toLocaleString()}</div>
            </div>

            {/* Quantity Controls */}
            <div className="mt-6 flex items-center justify-between border border-[#d4cfc8] rounded py-2 px-4 bg-[#f8f6f3]">
                <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 flex items-center justify-center text-lg hover:text-porsche-red transition-colors"
                >-</button>
                <span className="font-mono font-bold text-sm tracking-widest">{quantity}</span>
                <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center text-lg hover:text-porsche-red transition-colors"
                >+</button>
            </div>

            <button
                onClick={handleAdd}
                className={`mt-4 w-full py-4 flex items-center justify-center gap-2 border transition-all duration-300 rounded uppercase font-mono text-[10px] font-bold tracking-[0.2em] ${addedStatus ? "bg-porsche-red text-white border-porsche-red" : "bg-[#f8f6f3] text-[#1a1714] border-[#d4cfc8] hover:bg-black hover:text-white hover:border-black"}`}
            >
                {addedStatus ? (
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="flex items-center gap-2"
                    >
                        <Check className="w-4 h-4" /> Added
                    </motion.div>
                ) : (
                    "Add to Cart"
                )}
            </button>
        </div>
    );
}
