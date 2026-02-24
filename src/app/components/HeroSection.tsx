'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (delay = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
    }),
};

export default function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: containerRef });
    const y = useTransform(scrollYProgress, [0, 1], [0, -80]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section
            id="hero"
            ref={containerRef}
            className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 pb-16"
        >
            {/* Background orbs */}
            <div className="orb w-[600px] h-[600px] bg-indigo-600 top-[-100px] left-[-200px] dark:opacity-20 opacity-10" />
            <div className="orb w-[500px] h-[500px] bg-cyan-500 top-[200px] right-[-150px] dark:opacity-15 opacity-8" />
            <div className="orb w-[400px] h-[400px] bg-lime-500 bottom-[0px] left-[30%] dark:opacity-10 opacity-5" />

            {/* Grid overlay */}
            <div
                className="absolute inset-0 pointer-events-none dark:opacity-10 opacity-30"
                style={{
                    backgroundImage: `linear-gradient(rgba(99,102,241,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.3) 1px, transparent 1px)`,
                    backgroundSize: '60px 60px',
                }}
            />

            <motion.div
                style={{ y, opacity }}
                className="relative z-10 max-w-6xl mx-auto px-6 text-center"
            >
                {/* Badge */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={0}
                    className="inline-flex items-center gap-2 dark:bg-indigo-500/10 bg-indigo-50 border dark:border-indigo-500/30 border-indigo-200 rounded-full px-4 py-2 mb-8"
                >
                    <Sparkles className="w-4 h-4 text-indigo-500" />
                    <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                        World&apos;s First Cross-Domain AI Taste Engine
                    </span>
                </motion.div>

                {/* Main headline */}
                <motion.h1
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={0.1}
                    className="text-6xl sm:text-7xl md:text-8xl font-black leading-[0.9] tracking-tight mb-6 font-[family-name:var(--font-space)]"
                >
                    <span className="dark:text-white text-slate-900">Your Taste,</span>
                    <br />
                    <span className="gradient-text text-glow-indigo">Decoded.</span>
                    <br />
                    <span className="dark:text-white text-slate-900">Your World,</span>
                    <br />
                    <span className="gradient-text">Unified.</span>
                </motion.h1>

                {/* Sub-headline */}
                <motion.p
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={0.25}
                    className="text-lg sm:text-xl md:text-2xl dark:text-slate-400 text-slate-600 max-w-3xl mx-auto mb-12 leading-relaxed"
                >
                    Stop browsing. Start discovering.{' '}
                    <span className="dark:text-slate-200 text-slate-800 font-medium">VibeLens</span> connects your favorite
                    movies, music, and books to curate your next travel destination
                    and mood-based experience.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={0.4}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
                >
                    <motion.button
                        className="btn-primary text-white font-bold px-8 py-4 rounded-2xl text-lg flex items-center gap-3 group"
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.97 }}
                    >
                        <Sparkles className="w-5 h-5" />
                        Enter the Engine
                        <motion.span
                            animate={{ x: [0, 4, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                        >
                            <ArrowRight className="w-5 h-5" />
                        </motion.span>
                    </motion.button>

                    <motion.button
                        className="group flex items-center gap-3 px-8 py-4 rounded-2xl text-lg font-semibold dark:text-white text-slate-800 dark:bg-white/5 bg-slate-100 hover:dark:bg-white/10 hover:bg-slate-200 border dark:border-white/10 border-slate-200 transition-all"
                        whileHover={{ scale: 1.03, y: -2 }}
                        whileTap={{ scale: 0.97 }}
                    >
                        See the Science
                        <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                    </motion.button>
                </motion.div>

                {/* Stats row */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={0.55}
                    className="flex flex-wrap justify-center gap-8 md:gap-16"
                >
                    {[
                        { value: '98.7%', label: 'Vibe Accuracy' },
                        { value: '5 Domains', label: 'Cross-Connected' },
                        { value: '∞', label: 'Personalized Paths' },
                    ].map((stat) => (
                        <div key={stat.label} className="text-center">
                            <div className="text-3xl font-black gradient-text mb-1">{stat.value}</div>
                            <div className="text-sm dark:text-slate-500 text-slate-600">{stat.label}</div>
                        </div>
                    ))}
                </motion.div>
            </motion.div>

            {/* Floating decorative cards */}
            <motion.div
                animate={{ y: [0, -12, 0], rotate: [0, 2, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                className="absolute left-6 top-1/3 hidden lg:block"
            >
                <div className="glass-card p-4 w-48 shadow-xl shadow-indigo-500/10">
                    <div className="text-xs dark:text-slate-500 text-slate-500 mb-1">Now Connecting...</div>
                    <div className="text-sm font-semibold dark:text-white text-slate-800">🎬 Interstellar</div>
                    <div className="text-xs dark:text-indigo-400 text-indigo-600 mt-2">→ 🎵 Hans Zimmer Playlist</div>
                    <div className="text-xs dark:text-cyan-400 text-cyan-600">→ ✈️ Himalayas Retreat</div>
                </div>
            </motion.div>

            <motion.div
                animate={{ y: [0, -16, 0], rotate: [0, -2, 0] }}
                transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut', delay: 1 }}
                className="absolute right-6 top-1/4 hidden lg:block"
            >
                <div className="glass-card p-4 w-52 shadow-xl shadow-cyan-500/10">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center text-white text-xs font-bold">S</div>
                        <div>
                            <div className="text-xs font-semibold dark:text-white text-slate-800">Sarah K.</div>
                            <div className="text-xs dark:text-slate-500 text-slate-500">Soul-Sync Match</div>
                        </div>
                    </div>
                    <div className="text-2xl font-black gradient-text">89%</div>
                    <div className="text-xs dark:text-slate-400 text-slate-600">Shared Vibe Score</div>
                </div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 dark:text-slate-600 text-slate-400 text-xs"
            >
                <span>Scroll to explore</span>
                <ChevronDown className="w-5 h-5" />
            </motion.div>
        </section>
    );
}
