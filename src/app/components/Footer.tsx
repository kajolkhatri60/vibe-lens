'use client';

import { motion } from 'framer-motion';
import { Zap, Github, Twitter, Linkedin, ArrowUpRight } from 'lucide-react';

const footerLinks = {
    Product: ['Features', 'How it Works', 'Pricing', 'Changelog'],
    Company: ['About', 'Blog', 'Careers', 'Press Kit'],
    Legal: ['Privacy', 'Terms', 'Cookies'],
};

export default function Footer() {
    return (
        <footer className="relative border-t dark:border-slate-800/60 border-slate-200 overflow-hidden">
            {/* Subtle gradient top */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />

            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/40">
                                <Zap className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-bold font-[family-name:var(--font-space)] gradient-text">VibeLens</span>
                        </div>
                        <p className="text-sm dark:text-slate-400 text-slate-600 leading-relaxed mb-4 max-w-xs">
                            Built for the next generation of discovery. Your taste, decoded across every domain imaginable.
                        </p>
                        <div className="flex gap-3">
                            {[
                                { icon: Github, label: 'GitHub' },
                                { icon: Twitter, label: 'Twitter' },
                                { icon: Linkedin, label: 'LinkedIn' },
                            ].map(({ icon: Icon, label }) => (
                                <motion.a
                                    key={label}
                                    href="#"
                                    whileHover={{ y: -3, scale: 1.1 }}
                                    className="w-9 h-9 rounded-xl dark:bg-white/5 bg-slate-100 border dark:border-white/10 border-slate-200 flex items-center justify-center dark:text-slate-400 text-slate-600 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
                                    aria-label={label}
                                >
                                    <Icon className="w-4 h-4" />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    {Object.entries(footerLinks).map(([section, links]) => (
                        <div key={section}>
                            <div className="text-xs font-bold uppercase tracking-widest dark:text-slate-500 text-slate-500 mb-4">{section}</div>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link}>
                                        <motion.a
                                            href="#"
                                            className="text-sm dark:text-slate-400 text-slate-600 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors flex items-center gap-1 group"
                                            whileHover={{ x: 3 }}
                                        >
                                            {link}
                                            <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </motion.a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom bar */}
                <div className="border-t dark:border-slate-800 border-slate-200 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-sm dark:text-slate-600 text-slate-500 text-center">
                        © 2026 VibeLens Inc. All rights reserved.
                    </p>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
                        <span className="text-sm dark:text-slate-500 text-slate-600">All systems operational</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
