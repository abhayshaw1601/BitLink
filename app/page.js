"use client";

import Link from "next/link";
import { motion, useMotionValue, useTransform } from "framer-motion";

export default function Home() {
    return (
        <main className="min-h-screen text-white pt-24 pb-12 px-6 relative overflow-hidden bg-transparent selection:bg-zinc-800 selection:text-white">

            <section className="flex flex-col items-center justify-center text-center mt-20 max-w-4xl mx-auto relative z-10 w-full">
                <motion.div
                    animate={{ y: [0, -15, 0] }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                >
                    <h1
                        className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-white text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-400"
                    >
                        Shorten Your Links, <br />
                        <span className="text-zinc-500">Expand Your Reach.</span>
                    </h1>
                </motion.div>

                <p className="text-lg md:text-xl text-zinc-500 mb-10 max-w-2xl leading-relaxed mx-auto">
                    BitLinks allows you to create shortened URLs that are easy to share and track.
                    Experience the professional way to manage your links with our modern, fast, and secure platform.
                </p>

                <div className="flex gap-6">
                    <Link href="/shorten">
                        <motion.button
                            whileHover={{ y: -4, boxShadow: "0 0 20px rgba(255, 255, 255, 0.15)" }}
                            whileTap={{ scale: 0.98 }}
                            className="bg-white hover:bg-zinc-100 text-black text-lg px-8 py-4 rounded-md font-bold transition-all duration-300"
                        >
                            Start Shortening
                        </motion.button>
                    </Link>
                    <Link href="/about">
                        <motion.button
                            whileHover={{ y: -4, boxShadow: "0 0 20px rgba(39, 39, 42, 0.4)" }}
                            whileTap={{ scale: 0.98 }}
                            className="bg-zinc-900/50 hover:bg-zinc-800/80 backdrop-blur-sm text-white text-lg px-8 py-4 rounded-md font-bold transition-all duration-300 border border-zinc-800"
                        >
                            Learn More
                        </motion.button>
                    </Link>
                </div>
            </section>

            {/* Features Grid */}
            <section className="mt-32 grid md:grid-cols-3 gap-8 max-w-6xl mx-auto relative z-10 px-4 md:px-0">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="bg-zinc-900/20 border border-zinc-800/50 backdrop-blur-sm p-8 rounded-xl hover:border-zinc-700 transition-colors duration-300"
                >
                    <div className="h-12 w-12 bg-zinc-800/30 rounded-lg flex items-center justify-center mb-6 text-white font-bold text-xl ring-1 ring-zinc-800">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                        </svg>
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Lightning Fast</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed">
                        Generate short links in milliseconds. Our optimized infrastructure ensures instant redirects for your users.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="bg-zinc-900/20 border border-zinc-800/50 backdrop-blur-sm p-8 rounded-xl hover:border-zinc-700 transition-colors duration-300"
                >
                    <div className="h-12 w-12 bg-zinc-800/30 rounded-lg flex items-center justify-center mb-6 text-white font-bold text-xl ring-1 ring-zinc-800">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                        </svg>
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Secure & Reliable</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed">
                        Your data is safe with us. We use enterprise-grade encryption and reliable database solutions.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                    className="bg-zinc-900/20 border border-zinc-800/50 backdrop-blur-sm p-8 rounded-xl hover:border-zinc-700 transition-colors duration-300"
                >
                    <div className="h-12 w-12 bg-zinc-800/30 rounded-lg flex items-center justify-center mb-6 text-white font-bold text-xl ring-1 ring-zinc-800">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                        </svg>
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Analytics Ready</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed">
                        Track clicks and engagement. (Coming Soon) Gain insights into your audience with detailed statistics.
                    </p>
                </motion.div>
            </section>

        </main>
    );
}
