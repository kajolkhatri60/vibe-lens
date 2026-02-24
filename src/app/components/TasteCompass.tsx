'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    Radar,
    ResponsiveContainer,
    PolarRadiusAxis,
} from 'recharts';

const data = [
    { axis: 'Intellectual', value: 85, fullMark: 100 },
    { axis: 'Adventurous', value: 72, fullMark: 100 },
    { axis: 'Melancholy', value: 45, fullMark: 100 },
    { axis: 'Energetic', value: 68, fullMark: 100 },
    { axis: 'Nostalgic', value: 78, fullMark: 100 },
];

export default function TasteCompass() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="compass" className="py-28 px-6 relative overflow-hidden">
            {/* Background orbs */}
            <div className="orb w-[500px] h-[500px] bg-indigo-600 top-0 right-[-100px] dark:opacity-15 opacity-5" />

            <div className="max-w-7xl mx-auto" ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 dark:bg-cyan-500/10 bg-cyan-50 border dark:border-cyan-500/30 border-cyan-200 rounded-full px-4 py-2 mb-6">
                        <span className="text-sm font-medium text-cyan-600 dark:text-cyan-400">Section 02</span>
                    </div>
                    <h2 className="text-4xl sm:text-5xl md:text-6xl font-black dark:text-white text-slate-900 mb-6 font-[family-name:var(--font-space)]">
                        The <span className="gradient-text">Taste Compass</span>
                    </h2>
                    <p className="text-xl dark:text-slate-400 text-slate-600 max-w-2xl mx-auto">
                        Your Persona isn&apos;t a category; it&apos;s a vector.{' '}
                        <span className="dark:text-white text-slate-900 font-semibold">We map it in real-time.</span>
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Radar Chart */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="neon-border"
                    >
                        <div className="glass-card p-8 h-[420px] flex flex-col">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <h3 className="font-bold text-lg dark:text-white text-slate-900">Your Vibe Profile</h3>
                                    <p className="text-sm dark:text-slate-500 text-slate-600">Live personality mapping</p>
                                </div>
                                <div className="flex items-center gap-1">
                                    <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
                                    <span className="text-xs dark:text-slate-500 text-slate-600">Active</span>
                                </div>
                            </div>
                            <div className="flex-1">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadarChart data={data}>
                                        <PolarGrid
                                            stroke="rgba(99,102,241,0.2)"
                                            strokeWidth={1}
                                        />
                                        <PolarAngleAxis
                                            dataKey="axis"
                                            tick={{ fill: 'var(--foreground)', fontSize: 12, fontWeight: 600 }}
                                        />
                                        <PolarRadiusAxis
                                            angle={90}
                                            domain={[0, 100]}
                                            tick={false}
                                            axisLine={false}
                                            tickLine={false}
                                        />
                                        <Radar
                                            name="Profile"
                                            dataKey="value"
                                            stroke="#6366F1"
                                            fill="url(#radarGradient)"
                                            fillOpacity={0.6}
                                            strokeWidth={2}
                                        />
                                        <defs>
                                            <linearGradient id="radarGradient" x1="0" y1="0" x2="1" y2="1">
                                                <stop offset="0%" stopColor="#6366F1" />
                                                <stop offset="100%" stopColor="#A3E635" />
                                            </linearGradient>
                                        </defs>
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </motion.div>

                    {/* Axis Details */}
                    <div className="space-y-4">
                        {data.map((item, i) => (
                            <motion.div
                                key={item.axis}
                                initial={{ opacity: 0, x: 40 }}
                                animate={inView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                                className="neon-border"
                            >
                                <div className="glass-card p-4 flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                                        style={{
                                            background: `linear-gradient(135deg, rgba(99,102,241,${item.value / 100}), rgba(163,230,53,${item.value / 150}))`,
                                        }}
                                    >
                                        {['🧠', '🌍', '🌙', '⚡', '📼'][i]}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between mb-1.5">
                                            <span className="font-semibold text-sm dark:text-white text-slate-900">{item.axis}</span>
                                            <span className="text-sm font-bold gradient-text">{item.value}%</span>
                                        </div>
                                        <div className="h-2 dark:bg-slate-800 bg-slate-200 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={inView ? { width: `${item.value}%` } : {}}
                                                transition={{ duration: 1, delay: 0.5 + i * 0.12, ease: 'easeOut' }}
                                                className="h-full rounded-full"
                                                style={{
                                                    background: 'linear-gradient(90deg, #6366F1, #22D3EE, #A3E635)',
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
