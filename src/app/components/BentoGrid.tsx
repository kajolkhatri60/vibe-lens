'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Info, MapPin, ToggleLeft, ToggleRight, Zap, Globe, Headphones, Book } from 'lucide-react';

const tooltipText = "Recommended because your love for Jazz + Cold Weather = Nordic Noir Books";

function XAITooltip() {
    const [show, setShow] = useState(false);
    return (
        <div className="relative inline-flex">
            <button
                onMouseEnter={() => setShow(true)}
                onMouseLeave={() => setShow(false)}
                className="flex items-center gap-1 px-2 py-1 rounded-lg dark:bg-indigo-500/20 bg-indigo-100 text-indigo-600 dark:text-indigo-400 text-xs font-medium border dark:border-indigo-500/30 border-indigo-300 cursor-pointer"
            >
                <Info className="w-3 h-3" />
                Why this?
            </button>
            <AnimatePresence>
                {show && (
                    <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.9 }}
                        transition={{ duration: 0.2 }}
                        className="absolute -top-16 left-0 z-50 w-64 glass-card p-3 shadow-2xl shadow-indigo-500/20 text-xs dark:text-slate-300 text-slate-700 border dark:border-indigo-500/30 border-indigo-200"
                    >
                        <div className="flex items-start gap-2">
                            <Zap className="w-3 h-3 text-indigo-500 mt-0.5 flex-shrink-0" />
                            <span>{tooltipText}</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function AntiVibeFilter() {
    const [on, setOn] = useState(false);
    return (
        <button
            onClick={() => setOn(!on)}
            className="flex items-center gap-2 transition-all"
        >
            <motion.span
                animate={{ color: on ? '#ef4444' : '#6366f1' }}
                className="flex items-center gap-1 text-xs font-semibold"
            >
                {on ? <ToggleRight className="w-5 h-5 text-red-500" /> : <ToggleLeft className="w-5 h-5 text-indigo-500" />}
                <span className={on ? 'text-red-500' : 'text-indigo-500'}>{on ? 'Filter ON' : 'Filter OFF'}</span>
            </motion.span>
        </button>
    );
}

const cards = [
    {
        id: 'bridge',
        icon: '🌉',
        gradient: 'from-indigo-500/10 to-cyan-500/10',
        border: 'dark:border-indigo-500/30 border-indigo-200',
        size: 'lg:col-span-2',
        tag: 'The Bridge',
        title: 'Cross-Domain Intelligence',
        content: (
            <div className="space-y-3">
                <p className="text-sm dark:text-slate-400 text-slate-600">Loved <span className="font-semibold dark:text-white text-slate-900">Interstellar?</span> We&apos;ve found the perfect ambient playlist and a stargazing retreat in the Himalayas.</p>
                <div className="flex flex-wrap gap-2 mt-3">
                    {[
                        { icon: '🎬', label: 'Interstellar' },
                        { icon: '🎵', label: 'Hans Zimmer' },
                        { icon: '🏔️', label: 'Himalayas' },
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.4 + i * 0.1 }}
                            className="flex items-center gap-1 dark:bg-white/5 bg-slate-100 rounded-full px-3 py-1 text-xs dark:text-slate-300 text-slate-700"
                        >
                            <span>{item.icon}</span>
                            <span>{item.label}</span>
                        </motion.div>
                    ))}
                </div>
                <div className="flex gap-2 mt-2">
                    {[Headphones, Globe, Book].map((Icon, i) => (
                        <div key={i} className="w-7 h-7 rounded-lg dark:bg-indigo-500/20 bg-indigo-100 flex items-center justify-center">
                            <Icon className="w-4 h-4 text-indigo-500" />
                        </div>
                    ))}
                </div>
            </div>
        ),
    },
    {
        id: 'xai',
        icon: '🔍',
        gradient: 'from-cyan-500/10 to-lime-500/10',
        border: 'dark:border-cyan-500/30 border-cyan-200',
        size: '',
        tag: 'Explainable AI (XAI)',
        title: 'Transparent Intelligence',
        content: (
            <div className="space-y-3">
                <p className="text-sm dark:text-slate-400 text-slate-600">Every recommendation comes with a human-readable reason.</p>
                <XAITooltip />
                <div className="mt-2 dark:bg-white/5 bg-slate-50 rounded-xl p-3 text-xs dark:text-slate-400 text-slate-600 border dark:border-white/10 border-slate-200">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-amber-500">🎷</span>
                        <span className="font-medium">Jazz Listener</span>
                    </div>
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-blue-500">❄️</span>
                        <span className="font-medium">Cold Climate Lover</span>
                    </div>
                    <div className="h-px dark:bg-white/10 bg-slate-200 my-2" />
                    <div className="flex items-center gap-2">
                        <span className="text-indigo-500">📚</span>
                        <span className="gradient-text font-bold">Nordic Noir Books ✓</span>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'filter',
        icon: '🚫',
        gradient: 'from-rose-500/10 to-orange-500/10',
        border: 'dark:border-rose-500/30 border-rose-200',
        size: '',
        tag: 'Anti-Vibe Filter',
        title: 'Mood Killer Guard',
        content: (
            <div className="space-y-3">
                <p className="text-sm dark:text-slate-400 text-slate-600">Exclude vibes that ruin your mood. Your joy, protected.</p>
                <div className="space-y-2 mt-2">
                    {['🏙️ No Crowds', '😢 No Sad Endings', '🎢 No Thrill Rides'].map((vibe) => (
                        <div key={vibe} className="flex items-center justify-between dark:bg-white/5 bg-slate-50 rounded-xl px-3 py-2 border dark:border-white/10 border-slate-200">
                            <span className="text-xs dark:text-slate-300 text-slate-700 font-medium">{vibe}</span>
                            <AntiVibeFilter />
                        </div>
                    ))}
                </div>
            </div>
        ),
    },
    {
        id: 'location',
        icon: '📍',
        gradient: 'from-lime-500/10 to-emerald-500/10',
        border: 'dark:border-lime-500/30 border-lime-200',
        size: 'lg:col-span-2',
        tag: 'Location-Aware Context',
        title: 'Context-Adaptive Recs',
        content: (
            <div className="space-y-3">
                <p className="text-sm dark:text-slate-400 text-slate-600">Your recommendations shift as your environment changes — dynamically.</p>
                <div className="grid grid-cols-2 gap-3 mt-2">
                    {[
                        { location: 'Home', emoji: '🏠', recs: ['Dark Academia Books', 'Lo-Fi Playlist', 'Cozy Drama Films'] },
                        { location: 'Beach', emoji: '🏖️', recs: ['Upbeat Reggae', 'Adventure Novels', 'Surf Documentaries'] },
                    ].map((ctx) => (
                        <div key={ctx.location} className="dark:bg-white/5 bg-slate-50 rounded-xl p-3 border dark:border-white/10 border-slate-200">
                            <div className="flex items-center gap-2 mb-2">
                                <MapPin className="w-4 h-4 text-lime-500" />
                                <span className="text-sm font-semibold dark:text-white text-slate-900">{ctx.emoji} {ctx.location}</span>
                            </div>
                            {ctx.recs.map((r, i) => (
                                <div key={i} className="text-xs dark:text-slate-400 text-slate-600 py-0.5 flex items-center gap-1">
                                    <span className="w-1 h-1 rounded-full bg-lime-400 inline-block" />
                                    {r}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        ),
    },
];

export default function BentoGrid() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="features" className="py-28 px-6 relative overflow-hidden">
            <div className="orb w-[400px] h-[400px] bg-cyan-500 bottom-0 left-0 dark:opacity-10 opacity-5" />
            <div className="orb w-[300px] h-[300px] bg-lime-500 top-10 right-10 dark:opacity-10 opacity-5" />

            <div className="max-w-7xl mx-auto" ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 dark:bg-lime-500/10 bg-lime-50 border dark:border-lime-500/30 border-lime-200 rounded-full px-4 py-2 mb-6">
                        <span className="text-sm font-medium text-lime-600 dark:text-lime-400">Section 03</span>
                    </div>
                    <h2 className="text-4xl sm:text-5xl md:text-6xl font-black dark:text-white text-slate-900 mb-6 font-[family-name:var(--font-space)]">
                        Cross-Domain <span className="gradient-text">Intelligence</span>
                    </h2>
                    <p className="text-xl dark:text-slate-400 text-slate-600 max-w-2xl mx-auto">
                        One taste signal. Infinite cross-domain discoveries.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-min">
                    {cards.map((card, i) => (
                        <motion.div
                            key={card.id}
                            initial={{ opacity: 0, y: 40, scale: 0.95 }}
                            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            whileHover={{ y: -8, scale: 1.02 }}
                            className={`neon-border ${card.size}`}
                        >
                            <div className={`glass-card p-6 h-full bg-gradient-to-br ${card.gradient} border ${card.border} shadow-lg`}>
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <span className="text-xs font-semibold dark:text-slate-500 text-slate-500 uppercase tracking-widest">
                                            {card.tag}
                                        </span>
                                        <h3 className="text-lg font-bold dark:text-white text-slate-900 mt-1">{card.title}</h3>
                                    </div>
                                    <span className="text-2xl">{card.icon}</span>
                                </div>
                                {card.content}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
