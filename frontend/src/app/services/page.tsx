"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Wrench } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SERVICES = [
    {
        id: "s1",
        title: "Maintenance & Repair",
        description: "Preserving the performance of your Porsche with factory-trained technicians, specialized tools, and genuine Porsche parts.",
        icon: "🔧",
    },
    {
        id: "s2",
        title: "Porsche Classic",
        description: "Expert restoration and maintenance for historic Porsche models to ensure your classic remains authentic down to the smallest detail.",
        icon: "🛡️",
    },
    {
        id: "s3",
        title: "Exclusive Manufaktur",
        description: "Tailor your Porsche to your exact desires. From unique paint colors to bespoke interior trims, make it unmistakably yours.",
        icon: "✨",
    },
    {
        id: "s4",
        title: "Track Experience",
        description: "Master your machine. Receive professional driver training on world-class circuits to unlock the full potential of your Porsche.",
        icon: "🏁",
    },
    {
        id: "s5",
        title: "E-Performance Support",
        description: "Comprehensive diagnostics and battery health optimization tailored specifically for the Taycan and Porsche plug-in hybrids.",
        icon: "⚡",
    },
    {
        id: "s6",
        title: "Delivery & Storage",
        description: "Climate-controlled storage facilities and white-glove delivery services to keep your collection pristine when not on the road.",
        icon: "🏢",
    }
];

export default function ServicesPage() {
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
                        <Wrench className="w-10 h-10 md:w-16 md:h-16 text-porsche-red" strokeWidth={1.5} />
                        <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter">
                            Our Services
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="mt-6 text-lg text-[#8c8882] max-w-2xl font-light"
                    >
                        Uncompromising care for uncompromising machines. Discover the
                        comprehensive range of services dedicated to keeping your Porsche at peak performance.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="w-full h-px bg-black/10 mt-8"
                    />
                </div>

                {/* Services Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    {SERVICES.map((service, index) => (
                        <div key={service.id} className="group flex flex-col bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-black/[0.03] hover:shadow-[0_8px_40px_rgb(200,16,46,0.08)] hover:-translate-y-1 transition-all duration-500">

                            <div className="w-16 h-16 bg-[#f8f6f3] rounded-full flex items-center justify-center text-3xl mb-8 group-hover:scale-110 transition-transform duration-300 shadow-sm border border-black/5">
                                {service.icon}
                            </div>

                            <div className="flex flex-col gap-4 flex-1">
                                <span className="font-mono text-[10px] text-porsche-red tracking-[0.2em] uppercase">Service {String(index + 1).padStart(2, '0')}</span>
                                <h3 className="text-2xl font-bold uppercase tracking-tighter leading-[1.1]">{service.title}</h3>
                                <p className="text-[#8c8882] text-sm leading-relaxed mt-2">{service.description}</p>
                            </div>

                            <a
                                href="https://www.porsche.com/international/accessoriesandservice/porscheservice/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-8 flex items-center justify-center w-full py-4 bg-[#f8f6f3] text-[#1a1714] border border-[#d4cfc8] hover:bg-black hover:text-white hover:border-black transition-colors rounded uppercase font-mono text-[10px] font-bold tracking-[0.2em]"
                            >
                                Learn More
                            </a>
                        </div>
                    ))}
                </motion.div>
            </div>

            <Footer />
        </main>
    );
}
