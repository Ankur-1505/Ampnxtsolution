"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { RevealSection } from "@/components/MotionPrimitives";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function MinimalLuxuryHero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Gentle, serene Apple-like parallax on the sunlit room photograph
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.09]);
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  return (
    <>
      {/* =========================================================== */}
      {/* FULL-SCREEN LUXURY ROOM HERO — MINIMAL 1-LINE HEADLINE      */}
      {/* =========================================================== */}
      <section
        ref={heroRef}
        className="relative h-[86vh] min-h-[580px] max-h-[860px] w-full overflow-hidden flex items-end justify-center bg-[#edf4fc]"
      >
        {/* Full-Bleed Sunlit Luxury Hi-Fi Living Room Photo */}
        <motion.div
          style={{ scale: imgScale, y: imgY }}
          className="absolute inset-0 z-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${BASE_PATH}/images/showcase/hero-luxury-living-room.jpg`}
            alt="Sunlit luxury living room with flagship matte-black amplifier and floorstanding speakers"
            className="w-full h-full object-cover object-center"
          />
          {/* Subtle Lower Scrim so White/Glass Typography is Effortlessly Crisp */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-transparent" />
        </motion.div>

        {/* Minimal Centered Editorial Headline + Single Primary Button */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.08] text-white drop-shadow-[0_4px_24px_rgba(15,23,42,0.45)]"
          >
            Premium audio. Engineered for your space.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-sm sm:text-lg text-slate-100/95 font-normal max-w-2xl mx-auto drop-shadow-[0_2px_12px_rgba(15,23,42,0.4)]"
          >
            Flagship new &amp; bench-tested pre-owned AV in Mumbai with
            Pan-India boxed delivery.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex items-center justify-center"
          >
            <Link
              href="/marketplace"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white/95 hover:bg-white text-slate-950 hover:text-blue-700 text-sm font-semibold shadow-[0_16px_40px_rgba(15,23,42,0.28)] backdrop-blur-md transition"
            >
              Explore Marketplace
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* =========================================================== */}
      {/* APPLE / SONOS GALLERY EDITORIAL SHOWCASES (CLEAN & AIRY)    */}
      {/* =========================================================== */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 sm:space-y-28">
          {/* Editorial Feature 1: Flagship Amplifiers */}
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <div className="rounded-[2rem] overflow-hidden glass-panel p-2 bg-white/80">
                <div className="rounded-[1.6rem] overflow-hidden aspect-[16/10] bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`${BASE_PATH}/images/showcase/flagship-amp-macro.jpg`}
                    alt="Flagship brushed aluminum AV amplifier on frosted glass plinth"
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                New &amp; Tested Pre-Owned
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                Reference amplifiers, transparently verified.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Every pre-owned Marantz, Denon, Yamaha, and NAD amplifier is
                client-exchanged, kept unopened and un-repaired, and thermal
                load-tested across every channel at our Ghatkopar East bench.
              </p>
              <ul className="space-y-2.5 pt-1">
                {[
                  "1-month AmpNxt tested warranty & refundable token",
                  "Live A/B listening demo in Ghatkopar East, Mumbai",
                  "Video playback verification before Pan-India dispatch",
                ].map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-1" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href="/marketplace?condition=Tested%20Pre-Owned"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 transition"
                >
                  Browse Tested Pre-Owned Stock
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </RevealSection>

          {/* Editorial Feature 2: Custom Dolby Atmos Home Theatres */}
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 space-y-5 order-2 lg:order-1">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                Custom Home Theatre
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                Architectural Dolby Atmos, tailored to your room.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Clean, minimalist 5.1.2 and 7.1.4 home cinema installations
                designed around your interiors — with concealed cabling, exact
                speaker impedance matching, and Audyssey / YPAO calibration.
              </p>
              <ul className="space-y-2.5 pt-1">
                {[
                  "Recessed ceiling Atmos speakers & 4K laser projection",
                  "Room-matched floorstanders, center clarity & clean bass",
                  "End-to-end site visits across Mumbai & Thane",
                ].map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-1" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href="/services#home-theatre"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 transition"
                >
                  Explore Home Theatre Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="rounded-[2rem] overflow-hidden glass-panel p-2 bg-white/80">
                <div className="rounded-[1.6rem] overflow-hidden aspect-[16/10] bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`${BASE_PATH}/images/showcase/luxury-atmos-cinema.jpg`}
                    alt="Modern luxury Dolby Atmos home theatre living room"
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </>
  );
}
