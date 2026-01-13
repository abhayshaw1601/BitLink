"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";

const Background = () => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    useEffect(() => {
        const handleMouseMove = (e) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    // Parallax inputs - window dimensions would be better but hardcoded values work for effect
    // We assume a standard desktop size for the range [0, 1920] and [0, 1080]
    const orb1X = useTransform(mouseX, [0, 1920], [20, -20]);
    const orb1Y = useTransform(mouseY, [0, 1080], [20, -20]);

    const orb2X = useTransform(mouseX, [0, 1920], [-30, 30]);
    const orb2Y = useTransform(mouseY, [0, 1080], [-30, 30]);

    const orb3X = useTransform(mouseX, [0, 1920], [40, -40]);
    const orb3Y = useTransform(mouseY, [0, 1080], [40, -40]);

    return (
        <div className="fixed inset-0 -z-50 overflow-hidden bg-[#050505] pointer-events-none">
            {/* Noise Overlay */}
            <div
                className="absolute inset-0 z-[2] opacity-[0.02] mix-blend-overlay"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
                }}
            />

            {/* Grid Background with Mask */}
            <div className="absolute inset-0 z-[1]">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
            </div>

            {/* Stationary Central Orb */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] z-0" />

            {/* Parallax Orbs (Background Elements) */}
            <div className="absolute inset-0 overflow-hidden z-0">
                <motion.div
                    style={{ x: orb1X, y: orb1Y }}
                    className="absolute top-1/4 left-1/4 w-[28rem] h-[28rem] bg-indigo-900/10 rounded-full blur-[100px] opacity-60"
                />
                <motion.div
                    style={{ x: orb2X, y: orb2Y }}
                    className="absolute top-1/3 right-1/4 w-[24rem] h-[24rem] bg-zinc-800/10 rounded-full blur-[100px] opacity-40"
                />
                <motion.div
                    style={{ x: orb3X, y: orb3Y }}
                    className="absolute bottom-1/4 left-1/3 w-[32rem] h-[32rem] bg-zinc-800/10 rounded-full blur-[120px] opacity-50"
                />
            </div>
        </div>
    );
};

export default Background;
