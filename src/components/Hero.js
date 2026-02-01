"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
    return (
        <section id="home" className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-background">
            {/* Background Image - Full Bleed */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent z-10" />
                <Image
                    src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=2000"
                    alt="Bar Interior"
                    fill
                    className="object-cover grayscale-[0.5] contrast-[1.1]"
                    priority
                />
            </div>

            {/* Hero Content - Bottom Aligned / Brutalist Layout */}
            <div className="relative z-20 w-full max-w-[1400px] mx-auto px-8 md:px-16 pb-32 md:pb-48">
                <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                        <div className="max-w-5xl">
                            <span className="block text-primary font-sans font-bold tracking-[0.3em] uppercase mb-6 text-sm md:text-base">
                                EST. 2005 — RENDE, CS
                            </span>
                            <h1 className="heading-xl tracking-tighter mb-4 text-white">
                                Bar <br />
                                <span className="text-outline">Colosseo</span>
                            </h1>
                            <p className="max-w-xl text-lg md:text-2xl text-text-muted font-sans leading-relaxed font-light">
                                Un'icona urbana. L'arte della colazione, la spontaneità del pranzo,
                                l'eleganza dell'aperitivo.
                            </p>
                        </div>

                        <div className="flex flex-col gap-4">
                            <a href="#prodotti" className="btn-modern text-center">
                                Esplora Menù
                            </a>
                            <div className="hidden md:block w-[1px] h-32 bg-primary/30 self-center mt-4" />
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Side Label */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 rotate-90 origin-right hidden lg:block">
                <span className="text-[10px] tracking-[0.5em] uppercase text-white/20 whitespace-nowrap">
                    L'ESPERIENZA AUTENTICA DI RENDE — DAL 2005
                </span>
            </div>
        </section>
    );
}
