"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import dynamic from "next/dynamic";
import { useShop, ShopItem } from "@/context/ShopContext";
import { Plus, Check } from "lucide-react";

// Dynamically import the heavy 3D Scene with ssr: false so it never blocks the server compilation 
const ConfiguratorScene = dynamic(
    () => import("@/components/ConfiguratorScene"),
    { ssr: false, loading: () => <FallbackLoader /> }
);

function FallbackLoader() {
    return (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1a1714] z-0">
            {/* Very simple non-3D loading indicator to show while the heavy chunk downloads */}
            <div className="w-16 h-16 border-2 border-white/20 border-t-porsche-red rounded-full animate-spin"></div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#d4cfc8] mt-6 animate-pulse">
                Initializing 3D Engine...
            </p>
        </div>
    );
}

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

const CAR_OPTIONS = [
    { id: "gt2", name: "2019 911 GT2 RS", path: "/models/2019_porsche_911_gt2_rs_clubsport.glb", available: true, price: 293200, revSound: "/sounds/dragon-studio-car-engine-372477.mp3" },
    { id: "gt3", name: "1999 911 GT3", path: "/models/porsche_911_gt3.glb", available: false, price: 222500, revSound: "/sounds/2.mp3" },
    { id: "carrera", name: "2020 Carrera 4S", path: "/models/free_porsche_911_carrera_4s.glb", available: false, price: 138600, revSound: "/sounds/2.mp3" },
    { id: "918", name: "2014 918 Spyder", path: "/models/Porche 918 Spyder 2014.glb", available: false, price: 845000, revSound: "/sounds/dragon-studio-car-engine-372477.mp3" },
    { id: "targa", name: "2025 911 Targa", path: "/models/2025_porsche_911_targa_4_gts.glb", available: false, price: 151400, revSound: "/sounds/2.mp3" },
    { id: "cayman", name: "2016 Cayman GT4", path: "/models/porche_caymangt4.glb", available: false, price: 160700, revSound: "/sounds/dragon-studio-car-engine-372477.mp3" },
];

const CONFIG_PARTS: ShopItem[] = [
    { id: "cp1", name: "Centerlock Wheels", price: 8500, category: "Performance", image: "" },
    { id: "cp2", name: "Carbon Winglets", price: 1200, category: "Aerodynamics", image: "" },
    { id: "cp3", name: "Titanium Exhaust", price: 950, category: "Exhaust", image: "" },
];

export default function ModelsPage() {
    const [currentModelIndex, setCurrentModelIndex] = useState(0);
    const [notification, setNotification] = useState("");
    const { addToCart, addToWishlist } = useShop();
    const [addedParts, setAddedParts] = useState<string[]>([]);
    const [exteriorColor, setExteriorColor] = useState<string>("");
    const [lightColor, setLightColor] = useState<string>("");
    const [viewMode, setViewMode] = useState<"Exterior" | "Interior">("Exterior");
    const [isCustomizing, setIsCustomizing] = useState(false);

    const currentCar = CAR_OPTIONS[currentModelIndex];

    const COLORS = [
        { name: "Guards Red", hex: "#c8102e" },
        { name: "Carrara White", hex: "#f4f4f4" },
        { name: "Jet Black Metallic", hex: "#111111" },
        { name: "Racing Yellow", hex: "#f0d500" },
        { name: "Miami Blue", hex: "#0072b5" },
    ];

    const LIGHT_COLORS = [
        { name: "Standard White", hex: "#ffffff" },
        { name: "Matrix Blue", hex: "#00bfff" },
        { name: "Neon Pink", hex: "#ff00ff" },
        { name: "Laser Red", hex: "#ff1100" },
    ];

    const totalPrice = currentCar.price + addedParts.reduce((acc, partId) => {
        const item = CONFIG_PARTS.find(p => p.id === partId);
        return acc + (item?.price || 0);
    }, 0);

    const handleSelect = (index: number) => {
        const car = CAR_OPTIONS[index];
        if (car.available) {
            setCurrentModelIndex(index);
            setNotification("");
        } else {
            setNotification(`High-fidelity 3D model for ${car.name} is disabled. Customization logic remains active.`);
            setTimeout(() => setNotification(""), 4000);
        }
    };

    const handleAddPart = (part: ShopItem) => {
        addToCart(part);
        setAddedParts(prev => [...prev, part.id as string]);
        setNotification(`Added ${part.name} to your configuration.`);
        setTimeout(() => setNotification(""), 3000);
    };

    const handleSaveBuild = () => {
        addToWishlist({
            id: currentCar.id + Date.now().toString(),
            name: currentCar.name,
            price: totalPrice, // Use total price instead of base price for wishlist
            category: "Vehicle Configuration",
            image: "",
            color: exteriorColor
        });
        setNotification(`Configuration saved to wishlist!`);
        setTimeout(() => setNotification(""), 3000);
    };

    const handleShareBuild = () => {
        const params = new URLSearchParams();
        if (exteriorColor) params.set('color', exteriorColor.replace('#', ''));
        if (lightColor) params.set('light', lightColor.replace('#', ''));
        if (addedParts.length > 0) params.set('parts', addedParts.join(','));
        params.set('model', String(currentModelIndex));

        const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
        navigator.clipboard.writeText(url);
        setNotification("Build link copied to clipboard!");
        setTimeout(() => setNotification(""), 3000);
    };

    // Load URL state on mount
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        if (params.has('color')) setExteriorColor(`#${params.get('color')}`);
        if (params.has('light')) setLightColor(`#${params.get('light')}`);
        if (params.has('model')) setCurrentModelIndex(Number(params.get('model')));
        if (params.has('parts')) {
            setAddedParts(params.get('parts')!.split(','));
        }
    }, []);

    return (
        <main className="w-full h-[100dvh] bg-[#f8f6f3] text-[#1a1714] flex flex-col relative overflow-hidden">
            <Navbar />

            <div className="flex-1 w-full h-full relative">

                {/* 3D Canvas rendering the cars (Moved to dynamic lazy-loaded component) */}
                <motion.div
                    animate={{ x: isCustomizing ? '-20%' : '0%' }}
                    transition={{ type: "spring", stiffness: 60, damping: 20 }}
                    className="absolute inset-0 z-0 bg-[#E3E1DE] overflow-hidden"
                >
                    {viewMode === "Exterior" ? (
                        <ConfiguratorScene currentModel={currentCar.path} color={exteriorColor} lightColor={lightColor} />
                    ) : (
                        <div className="relative w-full h-full">
                            <img
                                src="/models/porsche-911-gt2rs-54.webp"
                                alt="Porsche Interior"
                                className="w-full h-full object-cover opacity-90 transform scale-105"
                            />

                            {/* Interior Circular Ignition Button */}
                            <button
                                onClick={() => {
                                    const audio = new Audio(currentCar.revSound);
                                    audio.volume = 0.9;
                                    audio.play().catch(e => console.error(e));
                                    setNotification(`Revving ${currentCar.name}...`);
                                    setTimeout(() => setNotification(""), 2000);
                                }}
                                className="absolute top-[48%] left-[28%] md:top-[55%] md:left-[35%] w-12 h-12 md:w-16 md:h-16 bg-porsche-red/90 hover:bg-porsche-red text-white flex items-center justify-center rounded-full font-bold shadow-[0_0_20px_rgba(200,16,46,0.6)] hover:shadow-[0_0_40px_rgba(200,16,46,1)] transition-all animate-pulse pointer-events-auto border-2 border-white/40 backdrop-blur-sm z-50 group"
                            >
                                <span className="text-[6px] md:text-[8px] tracking-[0.2em] font-mono group-hover:scale-110 transition-transform">START</span>
                            </button>
                        </div>
                    )}
                </motion.div>

                {/* 2D HTML User Interface overlaid on top of the 3D canvas */}
                <div className="relative z-10 w-full h-full pointer-events-none flex flex-col justify-between p-6 md:p-12">

                    {/* Top UI Container */}
                    <div className="flex justify-between items-start mt-24 h-full pb-10">

                        <div className="flex-1">
                            {!isCustomizing && (
                                <div className="pointer-events-auto bg-white/60 backdrop-blur-xl p-8 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.05)] border border-white max-w-sm">
                                    <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter leading-none">{currentCar.name}</h1>
                                    <div className="text-2xl mt-2 mb-6 font-mono tracking-tighter flex items-center justify-between">
                                        <AnimatedPrice value={currentCar.price} />
                                        <span className="text-[10px] text-[#8c8882] tracking-[0.2em] font-sans font-light uppercase border border-black/10 px-2 py-1 rounded">Base Price</span>
                                    </div>
                                    <p className="text-[#8c8882] font-mono text-[10px] uppercase tracking-widest leading-relaxed mb-6">
                                        Use touch or mouse to rotate and inspect the exterior.
                                    </p>
                                    <button
                                        onClick={() => setIsCustomizing(true)}
                                        className="w-full py-4 bg-black text-white hover:bg-porsche-red transition-colors rounded uppercase font-mono text-[10px] font-bold tracking-[0.2em]"
                                    >
                                        Customize
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Summary / Branding Panel (Drawer) on the Right */}
                        <AnimatePresence>
                            {isCustomizing && (
                                <motion.div
                                    initial={{ x: 300, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    exit={{ x: 300, opacity: 0 }}
                                    transition={{ type: "spring", stiffness: 80, damping: 20 }}
                                    className="pointer-events-auto backdrop-blur-3xl p-8 rounded-2xl shadow-[0_16px_40px_rgba(0,0,0,0.2)] border border-white max-w-md w-full h-auto max-h-[80vh] overflow-y-auto ml-auto"
                                    style={{
                                        scrollbarWidth: 'none',
                                        msOverflowStyle: 'none',
                                        backgroundColor: exteriorColor ? `${exteriorColor}15` : 'rgba(255,255,255,0.85)'
                                    }}
                                >
                                    <div className="flex justify-between items-center mb-4">
                                        <h1 className="text-3xl md:text-3xl font-bold uppercase tracking-tighter leading-none">{currentCar.name}</h1>
                                        <button onClick={() => setIsCustomizing(false)} className="text-xs uppercase font-bold text-[#8c8882] hover:text-black bg-white/50 px-3 py-1 rounded-full">
                                            Close
                                        </button>
                                    </div>
                                    <div className="text-2xl mt-2 mb-6 font-mono tracking-tighter flex items-center justify-between">
                                        <AnimatedPrice value={totalPrice} />
                                        <span className="text-[10px] text-[#8c8882] tracking-[0.2em] font-sans font-light uppercase border border-black/10 bg-white/50 px-2 py-1 rounded">Total Build</span>
                                    </div>

                                    <div className="mb-6">
                                        <div className="flex gap-2 mb-6">
                                            <button
                                                onClick={() => setViewMode("Exterior")}
                                                className={`flex-1 py-3 rounded text-xs font-bold uppercase tracking-widest border transition-colors ${viewMode === "Exterior" ? "bg-black text-white border-black" : "bg-white/50 text-black border-black/10 hover:border-black/50"}`}
                                            >Exterior</button>
                                            <button
                                                onClick={() => setViewMode("Interior")}
                                                className={`flex-1 py-3 rounded text-xs font-bold uppercase tracking-widest border transition-colors ${viewMode === "Interior" ? "bg-black text-white border-black" : "bg-white/50 text-black border-black/10 hover:border-black/50"}`}
                                            >Interior</button>
                                        </div>
                                        {viewMode === "Exterior" && (
                                            <>
                                                <span className="font-mono text-[10px] text-[#8c8882] tracking-widest uppercase block mb-3">Exterior Color</span>
                                                <div className="flex gap-3 mb-2 flex-wrap">
                                                    {COLORS.map(c => (
                                                        <button
                                                            key={c.hex}
                                                            onClick={() => setExteriorColor(c.hex)}
                                                            className={`w-12 h-12 rounded-full border-2 transition-all shadow-sm flex-shrink-0 ${exteriorColor === c.hex ? "border-black scale-110" : "border-transparent border-black/10 hover:scale-110"}`}
                                                            style={{ backgroundColor: c.hex }}
                                                            title={c.name}
                                                        />
                                                    ))}
                                                </div>

                                                <span className="font-mono text-[10px] text-[#8c8882] tracking-widest uppercase block mb-3 mt-6">Headlight Glow</span>
                                                <div className="flex gap-3 mb-2 flex-wrap">
                                                    {LIGHT_COLORS.map(c => (
                                                        <button
                                                            key={c.hex}
                                                            onClick={() => setLightColor(c.hex)}
                                                            className={`w-12 h-12 rounded-full border-2 transition-all shadow-sm flex-shrink-0 ${lightColor === c.hex ? "border-black scale-110" : "border-transparent border-black/10 hover:scale-110"}`}
                                                            style={{ backgroundColor: c.hex, boxShadow: lightColor === c.hex ? `0 0 15px ${c.hex}` : 'none' }}
                                                            title={c.name}
                                                        />
                                                    ))}
                                                </div>
                                            </>
                                        )}
                                    </div>

                                    <div className="flex flex-col gap-3">
                                        <button
                                            onClick={handleSaveBuild}
                                            className="w-full py-4 bg-black text-white hover:bg-porsche-red transition-colors rounded uppercase font-mono text-[10px] font-bold tracking-[0.2em]"
                                        >
                                            Save to Wishlist
                                        </button>
                                        <button
                                            onClick={handleShareBuild}
                                            className="w-full py-4 bg-white/50 border border-black/20 text-[#1a1714] hover:border-black transition-colors rounded uppercase font-mono text-[10px] font-bold tracking-[0.2em]"
                                        >
                                            Share Build
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Parts Upgrades Floating Vertical Bar */}
                        {isCustomizing && (
                            <div className="pointer-events-auto flex flex-col gap-4 pl-6">
                                <span className="font-mono text-[10px] text-[#8c8882] tracking-widest uppercase text-left">Equipment</span>
                                {CONFIG_PARTS.map((part) => {
                                    const isAdded = addedParts.includes(part.id as string);
                                    return (
                                        <div key={part.id} className="relative group flex items-center justify-start">

                                            {/* Hover Flyout Info */}
                                            <div className="absolute left-full ml-4 bg-black text-white p-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none text-left z-50">
                                                <p className="text-xs font-bold uppercase tracking-widest">{part.name}</p>
                                                <p className="font-mono text-[10px] text-[#8c8882]">+${part.price.toLocaleString()}</p>
                                            </div>

                                            {/* Circular Add Part Button */}
                                            <button
                                                onClick={() => handleAddPart(part)}
                                                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all bg-white/80 backdrop-blur-md shadow-lg border border-white/50 relative overflow-hidden group-hover:bg-white ${isAdded ? 'border-porsche-red' : ''}`}
                                            >
                                                {/* Fake Part Icon Background */}
                                                <div className="absolute inset-1 rounded-full bg-[#ede9e3] flex items-center justify-center">
                                                    <span className="text-[8px] font-mono text-[#8c8882] uppercase">Part</span>
                                                </div>

                                                {/* overlay Plus/Check Icon */}
                                                <div className={`absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] opacity-0 transition-opacity ${isAdded ? 'opacity-100 bg-porsche-red/90' : 'group-hover:opacity-100'}`}>
                                                    {isAdded ? <Check className="w-5 h-5 text-white" /> : <Plus className="w-5 h-5 text-white" />}
                                                </div>
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Notification Overlay */}
                    <AnimatePresence>
                        {notification && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 20 }}
                                className="fixed bottom-32 left-1/2 -translate-x-1/2 bg-black/90 backdrop-blur-md text-white px-8 py-4 rounded-xl shadow-2xl border border-white/10 font-mono text-xs text-center max-w-sm z-50 pointer-events-none"
                            >
                                {notification}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Bottom Model Selector Controls */}
                    <div className="mb-8 pointer-events-auto flex gap-4 bg-white/70 backdrop-blur-xl p-4 rounded-full border border-white/80 w-full max-w-[90vw] md:max-w-4xl mx-auto shadow-[0_10px_30px_rgba(0,0,0,0.08)] overflow-x-auto snap-x" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                        <style dangerouslySetInnerHTML={{
                            __html: `
                            div::-webkit-scrollbar { display: none; }
                        `}} />

                        {CAR_OPTIONS.map((car, index) => (
                            <button
                                key={car.id}
                                onClick={() => handleSelect(index)}
                                className={`px-8 py-4 rounded-full uppercase font-mono text-xs sm:text-sm font-bold transition-all whitespace-nowrap snap-center shrink-0 flex items-center gap-2 ${currentModelIndex === index ? "bg-porsche-red text-white shadow-[0_0_20px_rgba(200,16,46,0.4)] scale-105" : "text-[#1a1714] bg-white/60 hover:bg-white hover:scale-105"}`}
                            >
                                {car.name} {!car.available && <span className="opacity-50 text-[10px]">🔒</span>}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}
