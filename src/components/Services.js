"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const services = [
    {
        title: "Pasticceria",
        subtitle: "Mattina fragrante",
        description: "L'artigianalità del risveglio. Cornetti sfogliati a mano e caffè d'autore.",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1000",
        id: "colazione"
    },
    {
        title: "Tavola Calda",
        subtitle: "Pranzo iconico",
        description: "Gusto urbano e velocità. Rosticceria calda e piatti del giorno genuini.",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1000",
        id: "pranzo"
    },
    {
        title: "Aperitivo",
        subtitle: "Rito serale",
        description: "Mixology e selezione enotecnica. Il tramonto perfetto a Rende.",
        image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1000",
        id: "aperitivi"
    },
    {
        title: "Gelateria",
        subtitle: "Puro piacere",
        description: "Sperimentazione e tradizione. Gelato artigianale d'eccellenza.",
        image: "https://images.unsplash.com/photo-1563805367305-a276cae8d79a?auto=format&fit=crop&q=80&w=1000",
        id: "gelato"
    }
];

export default function Services() {
    return (
        <section id="prodotti" className="bg-background py-32 md:py-64">
            <div className="max-w-[1400px] mx-auto px-8 md:px-16">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-32 gap-16">
                    <div>
                        <h2 className="heading-lg text-white mb-4">
                            I Momenti <br />
                            <span className="text-outline">Del Gusto</span>
                        </h2>
                    </div>
                    <p className="max-w-md text-text-muted text-lg font-light leading-relaxed">
                        Quattro pilastri, un'unica esperienza. Accompagniamo ogni tua ora con
                        dedizione e ricerca della perfezione.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="relative aspect-[4/3] md:aspect-square group overflow-hidden bg-secondary"
                        >
                            <Image
                                src={service.image}
                                alt={service.title}
                                fill
                                className="object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                            />

                            <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-between z-20">
                                <div className="flex justify-between items-start">
                                    <span className="text-primary font-sans text-xs tracking-[0.3em] uppercase">
                                        / 0{index + 1}
                                    </span>
                                    <span className="text-white/20 font-serif italic text-4xl">
                                        {service.id.charAt(0).toUpperCase()}
                                    </span>
                                </div>

                                <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                                    <span className="block text-primary text-xs uppercase tracking-widest mb-2">
                                        {service.subtitle}
                                    </span>
                                    <h3 className="text-white text-4xl md:text-6xl font-serif font-black uppercase mb-4">
                                        {service.title}
                                    </h3>
                                    <p className="text-white/80 max-w-sm text-sm md:text-base opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 font-light">
                                        {service.description}
                                    </p>
                                </div>
                            </div>

                            {/* Minimal Overlay */}
                            <div className="absolute inset-0 bg-background/20 group-hover:bg-background/0 transition-colors duration-500" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
