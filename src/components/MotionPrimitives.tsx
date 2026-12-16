"use client";

import type { ReactNode } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { SITE_CONFIG } from "@/lib/site-config";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left bg-gradient-to-r from-blue-700 via-sky-400 to-cyan-300 shadow-[0_0_12px_rgba(56,189,248,0.8)]"
      aria-hidden="true"
    />
  );
}

export function RevealSection({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerCard({
  children,
  className = "",
  index = 0,
}: {
  children: ReactNode;
  className?: string;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.08, 0.32),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function BrandMarquee() {
  const items = [...SITE_CONFIG.brands, ...SITE_CONFIG.brands];

  return (
    <div className="relative overflow-hidden py-5 border-y border-white/75 glass-section">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-20 z-10 bg-gradient-to-r from-[#eef4fb] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-20 z-10 bg-gradient-to-l from-[#eef4fb] to-transparent"
      />

      <motion.div
        className="flex items-center gap-4 w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 28,
        }}
      >
        {items.map((brand, idx) => (
          <div
            key={`${brand}-${idx}`}
            className="flex items-center gap-4 shrink-0"
          >
            <span className="px-5 py-2 rounded-2xl glass-panel text-xs sm:text-sm font-bold tracking-[0.2em] text-slate-800 whitespace-nowrap">
              {brand}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400/80" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
