'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Shield, Heart, Music, Building2 } from 'lucide-react';

const users = [
    { name: 'Sarah K.', avatar: 'S', gradient: 'from-pink-500 to-rose-500', match: 89 },
    { name: 'Alex M.', avatar: 'A', gradient: 'from-indigo-500 to-violet-500', match: 74 },
    { name: 'Zara T.', avatar: 'Z', gradient: 'from-emerald-500 to-teal-500', match: 67 },
];

export default function SocialLayer() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="social" className="py-28 px-6 relative overflow-hidden">
            <div className="orb w-[500px] h-[500px] bg-violet-600 top-0 left-[-100px] dark:opacity-15 opacity-5" />
            <div className="orb w-[400px] h-[400px] bg-rose-500 bottom-0 right-0 dark:opacity-10 opacity-5" />

            <div className="max-w-7xl mx-auto" ref={ref}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Text content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 dark:bg-violet-500/10 bg-violet-50 border dark:border-violet-500/30 border-violet-200 rounded-full px-4 py-2 mb-6">
                            <span className="text-sm font-medium text-violet-600 dark:text-violet-400">Section 04</span>
                        </div>
                        <h2 className="text-4xl sm:text-5xl font-black dark:text-white text-slate-900 mb-6 font-[family-name:var(--font-space)]">
                            The <span className="gradient-text">Vibe-Match</span>
                            <br /> Social Layer
                        </h2>
                        <p className="text-lg dark:text-slate-400 text-slate-600 mb-8 leading-relaxed">
                            Human Discovery without the noise. Connect with people who share your{' '}
                            <span className="dark:text-white text-slate-900 font-semibold">exact aesthetic frequency.</span>
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center flex-shrink-0">
                                    <Heart className="w-5 h-5 text-violet-500" />
                                </div>
                                <div>
                                    <div className="font-semibold dark:text-white text-slate-900 mb-1">Personality-Based Connection</div>
                                    <div className="text-sm dark:text-slate-400 text-slate-600">Not social media. Pure vibe alignment.</div>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                                    <Shield className="w-5 h-5 text-indigo-500" />
                                </div>
                                <div>
                                    <div className="font-semibold dark:text-white text-slate-900 mb-1">Zero Social Data Collected</div>
                                    <div className="text-sm dark:text-slate-400 text-slate-600">Your profile is your taste, nothing else.</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Soul Sync UI */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="space-y-4"
                    >
                        {/* Featured match */}
                        <motion.div
                            whileHover={{ y: -4 }}
                            className="neon-border"
                        >
                            <div className="glass-card p-6 border dark:border-violet-500/30 border-violet-200 bg-gradient-to-br from-violet-500/5 to-indigo-500/5">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="relative">
                                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center text-white text-xl font-black">
                                            S
                                        </div>
                                        <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-green-500 border-2 dark:border-slate-900 border-white" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="font-bold dark:text-white text-slate-900">Sarah K.</div>
                                        <div className="text-sm dark:text-slate-400 text-slate-600">New York City</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-3xl font-black gradient-text">89%</div>
                                        <div className="text-xs dark:text-slate-500 text-slate-600">Soul-Sync™</div>
                                    </div>
                                </div>

                                <div className="dark:bg-white/5 bg-slate-50 rounded-xl p-3 mb-3 border dark:border-white/10 border-slate-200">
                                    <p className="text-sm dark:text-slate-300 text-slate-700 italic">
                                        &ldquo;You share an <span className="font-bold gradient-text">89% Soul-Sync</span> with Sarah. You both appreciate <span className="font-semibold dark:text-white text-slate-900">70s Rock</span> and <span className="font-semibold dark:text-white text-slate-900">Minimalist Architecture</span>.&rdquo;
                                    </p>
                                </div>

                                <div className="flex gap-2">
                                    {[
                                        { icon: '🎸', label: '70s Rock' },
                                        { icon: '🏛️', label: 'Minimalism' },
                                        { icon: '☕', label: 'Slow Mornings' },
                                    ].map((tag) => (
                                        <span key={tag.label} className="flex items-center gap-1 text-xs dark:bg-white/5 bg-slate-100 border dark:border-white/10 border-slate-200 rounded-full px-2.5 py-1 dark:text-slate-400 text-slate-600">
                                            {tag.icon} {tag.label}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* Other matches */}
                        {users.slice(1).map((user, i) => (
                            <motion.div
                                key={user.name}
                                initial={{ opacity: 0, y: 20 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: 0.4 + i * 0.1 }}
                                whileHover={{ y: -3 }}
                                className="neon-border"
                            >
                                <div className="glass-card px-5 py-4 flex items-center gap-4">
                                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${user.gradient} flex items-center justify-center text-white font-bold text-sm`}>
                                        {user.avatar}
                                    </div>
                                    <div className="flex-1">
                                        <div className="font-semibold text-sm dark:text-white text-slate-900">{user.name}</div>
                                        <div className="flex gap-2 mt-1">
                                            <Music className="w-3 h-3 dark:text-slate-500 text-slate-400" />
                                            <Building2 className="w-3 h-3 dark:text-slate-500 text-slate-400" />
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-lg font-black gradient-text">{user.match}%</div>
                                        <div className="text-xs dark:text-slate-600 text-slate-500">match</div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
