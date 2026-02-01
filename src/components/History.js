"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function History() {
    return (
        <section id="storia" className="py-32 md:py-64 bg-secondary overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-8 md:px-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

                    {/* Large Editorial Headline */}
                    <div className="lg:col-span-7">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 1 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="heading-lg text-white mb-12">
                                Un'Identità <br />
                                <span className="text-outline">Senza Tempo</span>
                            </h2>

                            <blockquote className="text-2xl md:text-4xl font-serif italic text-primary leading-tight mb-20 max-w-3xl">
                                "Dal 2005, intrecciamo eccellenza e quotidianità. Non siamo solo un luogo,
                                siamo il ritmo di Rende."
                            </blockquote>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-text-muted font-light leading-relaxed">
                                <p>
                                    Siamo nati per essere il baricentro del quartiere universitario.
                                    Una storia fatta di ricerca continua, dalla selezione del chicco
                                    perfetto alla precisione della pasticceria fine.
                                </p>
                                <p>
                                    Vent'anni dopo, la nostra visione resta immutata: offrire
                                    un'esperienza che eleva l'ordinario in straordinario, ogni singolo giorno.
                                </p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Abstract Brand Image */}
                    <div className="lg:col-span-5 relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{ duration: 1 }}
                            viewport={{ once: true }}
                            className="relative aspect-[4/5] overflow-hidden"
                        >
                            <Image
                                src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&q=80&w=1200"
                                alt="Atmosphere"
                                fill
                                className="object-cover contrast-125 grayscale"
                            />
                            <div className="absolute inset-0 border-[20px] border-background/20 m-6" />
                        </motion.div>

                        {/* Visual Stats */}
                        <div className="absolute -bottom-10 -left-10 bg-primary p-10 hidden md:block">
                            <span className="block text-background font-serif font-black text-6xl">20</span>
                            <span className="text-background/80 uppercase tracking-widest text-xs font-bold">Years of Passion</span>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
