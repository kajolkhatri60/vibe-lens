'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ThumbsUp, ThumbsDown, RefreshCw, Sparkles } from 'lucide-react';

const recommendations = [
    {
        title: 'Midnight in Tokyo',
        type: 'Travel Experience',
        emoji: '🌙',
        reason: 'Your Jazz + Urban aesthetic = Night markets + Ambient sounds',
        gradient: 'from-violet-600 to-indigo-600',
    },
    {
        title: 'Norwegian Wood',
        type: 'Book',
        emoji: '📖',
        reason: 'Your melancholy score (45%) + Intellectual (85%) = Literary fiction',
        gradient: 'from-cyan-600 to-blue-600',
    },
    {
        title: 'Tycho - Weather',
        type: 'Album',
        emoji: '🎵',
        reason: 'Your Nostalgic (78%) + Energetic (68%) = Ambient Electronic',
        gradient: 'from-lime-600 to-emerald-600',
    },
    {
        title: 'Dune (2021)',
        type: 'Film',
        emoji: '🎬',
        reason: 'Intellectual (85%) + Adventurous (72%) = Epic Sci-Fi',
        gradient: 'from-amber-600 to-orange-600',
    },
];

export default function FeedbackLoop() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: '-100px' });
    const [current, setCurrent] = useState(0);
    const [liked, setLiked] = useState<number[]>([]);
    const [disliked, setDisliked] = useState<number[]>([]);
    const [accuracy, setAccuracy] = useState(76);

    const handleLike = () => {
        setLiked([...liked, current]);
        setAccuracy((p) => Math.min(p + 3, 99));
        setCurrent((c) => (c + 1) % recommendations.length);
    };

    const handleDislike = () => {
        setDisliked([...disliked, current]);
        setAccuracy((p) => Math.min(p + 1, 99));
        setCurrent((c) => (c + 1) % recommendations.length);
    };

    const handleRefresh = () => {
        setCurrent((c) => (c + 1) % recommendations.length);
    };

    const rec = recommendations[current];

    return (
        <section id="vibes" className="py-28 px-6 relative overflow-hidden">
            <div className="orb w-[600px] h-[600px] bg-indigo-600 top-[-200px] right-[-200px] dark:opacity-15 opacity-5" />
            <div className="orb w-[400px] h-[400px] bg-cyan-500 bottom-0 left-0 dark:opacity-10 opacity-5" />

            <div className="max-w-7xl mx-auto" ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 dark:bg-indigo-500/10 bg-indigo-50 border dark:border-indigo-500/30 border-indigo-200 rounded-full px-4 py-2 mb-6">
                        <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400">Section 05</span>
                    </div>
                    <h2 className="text-4xl sm:text-5xl md:text-6xl font-black dark:text-white text-slate-900 mb-6 font-[family-name:var(--font-space)]">
                        The Self-Evolving{' '}
                        <span className="gradient-text">Feedback Loop</span>
                    </h2>
                    <p className="text-xl dark:text-slate-400 text-slate-600">
                        The more you vibe, the smarter it gets.
                    </p>
                </motion.div>

                <div className="max-w-2xl mx-auto">
                    {/* Accuracy meter */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.2 }}
                        className="glass-card p-5 mb-6 border dark:border-indigo-500/30 border-indigo-200"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-indigo-500" />
                                <span className="text-sm font-semibold dark:text-white text-slate-900">Engine Accuracy</span>
                            </div>
                            <motion.span
                                key={accuracy}
                                initial={{ scale: 1.3, color: '#A3E635' }}
                                animate={{ scale: 1 }}
                                className="text-2xl font-black gradient-text"
                            >
                                {accuracy}%
                            </motion.span>
                        </div>
                        <div className="h-2 dark:bg-slate-800 bg-slate-200 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full rounded-full"
                                style={{ background: 'linear-gradient(90deg, #6366F1, #22D3EE, #A3E635)' }}
                                animate={{ width: `${accuracy}%` }}
                                transition={{ duration: 0.5 }}
                            />
                        </div>
                        <p className="text-xs dark:text-slate-500 text-slate-500 mt-2">
                            {liked.length + disliked.length} vibes processed · Keep going to improve accuracy
                        </p>
                    </motion.div>

                    {/* Main vibe card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.3 }}
                        className="neon-border mb-4"
                    >
                        <div className="glass-card overflow-hidden">
                            {/* Card header with gradient */}
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={current}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    <div className={`bg-gradient-to-r ${rec.gradient} p-8 flex flex-col items-center text-center text-white`}>
                                        <span className="text-5xl mb-3">{rec.emoji}</span>
                                        <span className="text-xs font-semibold uppercase tracking-widest opacity-80 mb-1">{rec.type}</span>
                                        <h3 className="text-2xl font-black">{rec.title}</h3>
                                    </div>
                                    <div className="p-5">
                                        <div className="flex items-start gap-2 dark:bg-white/5 bg-slate-50 rounded-xl p-3 border dark:border-white/10 border-slate-200 mb-4">
                                            <span className="text-indigo-500 mt-0.5">⚡</span>
                                            <p className="text-sm dark:text-slate-400 text-slate-600">{rec.reason}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>

                            {/* Action buttons */}
                            <div className="flex items-center justify-center gap-4 pb-6 px-6">
                                <motion.button
                                    onClick={handleDislike}
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.93 }}
                                    className="w-14 h-14 rounded-2xl dark:bg-rose-500/10 bg-rose-50 border dark:border-rose-500/30 border-rose-200 flex items-center justify-center text-rose-500 hover:dark:bg-rose-500/20 hover:bg-rose-100 transition-colors"
                                >
                                    <ThumbsDown className="w-6 h-6" />
                                </motion.button>
                                <motion.button
                                    onClick={handleRefresh}
                                    whileHover={{ scale: 1.05, rotate: 180 }}
                                    whileTap={{ scale: 0.95 }}
                                    transition={{ rotate: { duration: 0.4 } }}
                                    className="w-12 h-12 rounded-2xl dark:bg-white/5 bg-slate-100 border dark:border-white/10 border-slate-200 flex items-center justify-center dark:text-slate-400 text-slate-600 hover:dark:bg-white/10 hover:bg-slate-200 transition-colors"
                                >
                                    <RefreshCw className="w-5 h-5" />
                                </motion.button>
                                <motion.button
                                    onClick={handleLike}
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.93 }}
                                    className="w-14 h-14 rounded-2xl dark:bg-lime-500/10 bg-lime-50 border dark:border-lime-500/30 border-lime-200 flex items-center justify-center text-lime-500 hover:dark:bg-lime-500/20 hover:bg-lime-100 transition-colors"
                                >
                                    <ThumbsUp className="w-6 h-6" />
                                </motion.button>
                            </div>
                        </div>
                    </motion.div>

                    {/* Signal indicators */}
                    <div className="flex justify-center gap-2">
                        {recommendations.map((_, i) => (
                            <motion.div
                                key={i}
                                className={`h-1.5 rounded-full transition-all duration-300 ${i === current
                                        ? 'w-8 bg-indigo-500'
                                        : liked.includes(i)
                                            ? 'w-4 bg-lime-500'
                                            : disliked.includes(i)
                                                ? 'w-4 bg-rose-500'
                                                : 'w-4 dark:bg-slate-700 bg-slate-300'
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
