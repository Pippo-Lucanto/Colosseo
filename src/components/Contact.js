"use client";

import { motion } from "framer-motion";
import { Phone, MapPin, Clock, Facebook, Instagram, ArrowUpRight } from "lucide-react";

export default function Contact() {
    return (
        <section id="contatti" className="bg-background py-32 md:py-64 border-t border-white/5">
            <div className="max-w-[1400px] mx-auto px-8 md:px-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">

                    {/* Contact Details */}
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="heading-lg text-white mb-24"
                        >
                            Let's <br />
                            <span className="text-outline">Connect</span>
                        </motion.h2>

                        <div className="space-y-20">
                            <div className="group border-b border-white/10 pb-8 flex justify-between items-end">
                                <div>
                                    <span className="text-primary text-xs uppercase tracking-[0.3em] mb-4 block">Visit Us</span>
                                    <a
                                        href="https://goo.gl/maps/xqjX4iGZ3Wp5Lq8r8"
                                        target="_blank"
                                        className="text-2xl md:text-3xl font-serif text-white hover:text-primary transition-colors flex items-center gap-2"
                                    >
                                        Piazza Santo Sergio, 1 <ArrowUpRight size={24} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </a>
                                    <p className="text-text-muted mt-2">87036 Rende (CS), Italy</p>
                                </div>
                            </div>

                            <div className="group border-b border-white/10 pb-8 flex justify-between items-end">
                                <div>
                                    <span className="text-primary text-xs uppercase tracking-[0.3em] mb-4 block">Talk to Us</span>
                                    <a
                                        href="tel:0984839951"
                                        className="text-2xl md:text-3xl font-serif text-white hover:text-primary transition-colors"
                                    >
                                        +39 0984 839951
                                    </a>
                                </div>
                            </div>

                            <div className="group border-b border-white/10 pb-8 flex justify-between items-end">
                                <div>
                                    <span className="text-primary text-xs uppercase tracking-[0.3em] mb-4 block">Hours</span>
                                    <p className="text-2xl md:text-3xl font-serif text-white">Daily: 06:00 — 02:00</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-8 mt-16 font-sans text-xs font-bold tracking-[0.3em] uppercase">
                            <a href="https://www.facebook.com/bar.colosseo.rende" target="_blank" className="text-white/40 hover:text-white transition-colors">Facebook</a>
                            <a href="#" className="text-white/40 hover:text-white transition-colors">Instagram</a>
                        </div>
                    </div>

                    {/* Minimal Map Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="relative h-[600px] grayscale invert contrast-150 brightness-[0.7]"
                    >
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3082.903426105825!2d16.2235!3d39.3582!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x133fbc53f46f3a79%3A0xe7f58e1c6e8e8e8e!2sBar%20Colosseo!5e0!3m2!1sit!2sit!4v1620000000000!5m2!1sit!2sit"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            className="rounded-none filter saturate-0 contrast-125"
                        ></iframe>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
