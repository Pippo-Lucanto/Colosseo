"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "#home" },
        { name: "Identity", href: "#storia" },
        { name: "Moments", href: "#prodotti" },
        { name: "Connect", href: "#contatti" },
    ];

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? "glass py-3" : "bg-transparent py-8"
                }`}
        >
            <div className="max-w-[1400px] mx-auto px-8 md:px-16">
                <div className="flex justify-between items-center">
                    {/* Logo & Branding */}
                    <Link href="/" className="flex items-center group">
                        <div className="relative w-8 h-8 transition-transform duration-500 group-hover:rotate-12">
                            <Image
                                src="/logo.png"
                                alt="Logo"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <span className="ml-4 font-serif text-xl font-black tracking-tighter text-white uppercase overflow-hidden">
                            <motion.span
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                className="block"
                            >
                                Colosseo
                            </motion.span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-12">
                        <div className="flex gap-10">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-[10px] tracking-[0.3em] font-bold text-white/60 hover:text-primary transition-colors uppercase"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                        <a
                            href="tel:0984839951"
                            className="btn-modern !py-2 !px-6 !text-[10px]"
                        >
                            Call Now
                        </a>
                    </div>

                    {/* Mobile toggle */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden text-white hover:text-primary transition-colors p-2"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Modern Mobile Menu Overlay */}
            <motion.div
                initial={false}
                animate={{ height: isOpen ? "100vh" : 0 }}
                className="fixed inset-x-0 top-0 bg-background overflow-hidden z-40 md:hidden"
            >
                <div className="flex flex-col items-center justify-center h-full gap-8 px-6">
                    {navLinks.map((link, i) => (
                        <motion.div
                            key={link.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 20 }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <Link
                                href={link.href}
                                className="text-4xl font-serif font-black uppercase text-white hover:text-primary"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        </motion.div>
                    ))}
                    <motion.a
                        href="tel:0984839951"
                        className="btn-modern mt-8 w-full text-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: isOpen ? 1 : 0 }}
                    >
                        Chiama Ora
                    </motion.a>
                </div>
            </motion.div>
        </nav>
    );
}
