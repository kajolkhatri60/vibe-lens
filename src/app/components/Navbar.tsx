'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Menu, X, Sun, Moon } from 'lucide-react';

export default function Navbar() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        setMounted(true);
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const navLinks = [
        { label: 'Features', href: '#features' },
        { label: 'Compass', href: '#compass' },
        { label: 'Connect', href: '#social' },
        { label: 'Vibes', href: '#vibes' },
    ];

    return (
        <motion.nav
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                ? 'dark:bg-slate-950/80 bg-white/80 backdrop-blur-xl border-b dark:border-indigo-500/20 border-slate-200 shadow-lg dark:shadow-indigo-500/10'
                : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <motion.a
                    href="#"
                    className="flex items-center gap-2 group"
                    whileHover={{ scale: 1.04 }}
                >
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/40 group-hover:shadow-indigo-500/60 transition-all">
                        <Zap className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xl font-bold font-[family-name:var(--font-space)] gradient-text">
                        VibeLens
                    </span>
                </motion.a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <motion.a
                            key={link.label}
                            href={link.href}
                            className="text-sm font-medium dark:text-slate-400 text-slate-600 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors relative group"
                            whileHover={{ y: -1 }}
                        >
                            {link.label}
                            <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-indigo-500 group-hover:w-full transition-all duration-300" />
                        </motion.a>
                    ))}
                </div>

                {/* Right side */}
                <div className="flex items-center gap-3">
                    {/* Theme Toggle */}
                    {mounted && (
                        <motion.button
                            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                            className="relative w-14 h-7 rounded-full dark:bg-slate-800 bg-slate-200 flex items-center transition-colors duration-300 p-1 border dark:border-slate-700 border-slate-300"
                            whileTap={{ scale: 0.95 }}
                            title="Toggle theme"
                        >
                            <motion.div
                                layout
                                transition={{ type: 'spring', stiffness: 600, damping: 35 }}
                                className={`w-5 h-5 rounded-full flex items-center justify-center shadow-md ${theme === 'dark'
                                    ? 'ml-auto bg-gradient-to-br from-indigo-400 to-cyan-400'
                                    : 'ml-0 bg-gradient-to-br from-amber-400 to-orange-400'
                                    }`}
                            >
                                <AnimatePresence mode="wait">
                                    {theme === 'dark' ? (
                                        <motion.div key="moon" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                                            <Moon className="w-3 h-3 text-white" />
                                        </motion.div>
                                    ) : (
                                        <motion.div key="sun" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                                            <Sun className="w-3 h-3 text-white" />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        </motion.button>
                    )}

                    {/* CTA */}
                    <motion.a
                        href="#hero"
                        className="hidden md:flex btn-primary text-white text-sm font-semibold px-5 py-2 rounded-full items-center gap-2"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                    >
                        <Zap className="w-4 h-4" />
                        Get Started
                    </motion.a>

                    {/* Mobile menu */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="md:hidden dark:text-white text-slate-800 p-1"
                    >
                        {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden dark:bg-slate-950/95 bg-white/95 backdrop-blur-xl border-t dark:border-slate-800 border-slate-200 px-6 pb-6"
                    >
                        {navLinks.map((link, i) => (
                            <motion.a
                                key={link.label}
                                href={link.href}
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: i * 0.07 }}
                                onClick={() => setMenuOpen(false)}
                                className="block py-3 text-base font-medium dark:text-slate-300 text-slate-700 border-b dark:border-slate-800 border-slate-100 hover:text-indigo-500 transition-colors"
                            >
                                {link.label}
                            </motion.a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
