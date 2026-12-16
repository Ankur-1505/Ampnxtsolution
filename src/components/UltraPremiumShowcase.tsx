"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Phone,
  ShieldCheck,
  Sparkles,
  Truck,
  Volume2,
  VolumeX,
  Waves,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { AcousticWaveCanvas } from "@/components/AcousticWaveCanvas";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

const STORY_CHAPTERS = [
  {
    id: "setup",
    step: "01",
    shortLabel: "01 · Acoustic Setup",
    eyebrow: "AI-ASSISTED ACOUSTIC ENGINEERING",
    title: "Every Speaker & Amplifier Calibrated to Your Exact Room",
    description:
      "From impedance matching (4, 6 & 8 Ohm) to millimeter-accurate speaker toe-in and room acoustic tuning — we engineer effortless musical clarity before handover.",
    image: `${BASE_PATH}/images/showcase/hero-avatar-setup.jpg`,
    imageAlt: "AmpNxt AI audio specialist calibrating a luxury hi-fi music system",
    metricA: { label: "CALIBRATION", value: "Audyssey XT32 / YPAO" },
    metricB: { label: "IMPEDANCE", value: "4–8 Ω Matched" },
    metricC: { label: "SHOWROOM", value: "Ghatkopar East Live Demo" },
  },
  {
    id: "amplifier",
    step: "02",
    shortLabel: "02 · Flagship Amplifiers",
    eyebrow: "NEW & BENCH-TESTED PRE-OWNED",
    title: "Reference Marantz, Denon, Yamaha & NAD — Verified Under Load",
    description:
      "Every pre-owned unit is sourced from client upgrades, kept unopened & un-repaired, thermal load-tested across all channels, and protected by our 1-month tested warranty.",
    image: `${BASE_PATH}/images/showcase/flagship-amp-macro.jpg`,
    imageAlt: "Flagship brushed-titanium hi-fi AV amplifier with glowing ice-blue OLED display",
    metricA: { label: "WARRANTY", value: "1-Month Tested" },
    metricB: { label: "CONDITION", value: "Unopened Internals" },
    metricC: { label: "BOOKING", value: "Refundable Token" },
  },
  {
    id: "cinema",
    step: "03",
    shortLabel: "03 · Dolby Atmos Cinema",
    eyebrow: "CUSTOM HOME THEATRE & PAN-INDIA",
    title: "Architectural 5.1.2 & 7.1.4 Dolby Atmos Cinemas",
    description:
      "Clean, wire-free Mumbai living-room theatres with recessed ceiling Atmos channels and 4K projection — plus live video-verified boxed courier shipping across India.",
    image: `${BASE_PATH}/images/showcase/luxury-atmos-cinema.jpg`,
    imageAlt: "Luxury modern Dolby Atmos home theatre living room with tower speakers",
    metricA: { label: "FORMAT", value: "5.1.2 / 7.1.4 Atmos" },
    metricB: { label: "DELIVERY", value: "Pan-India Boxed" },
    metricC: { label: "RATING", value: "4.9 ★ Google Verified" },
  },
];

export function UltraPremiumShowcase() {
  const heroRef = useRef<HTMLElement | null>(null);
  const storyRef = useRef<HTMLElement | null>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // Subtle Hero Parallax
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImgScale = useTransform(heroScroll, [0, 1], [1.02, 1.14]);
  const heroImgY = useTransform(heroScroll, [0, 1], [0, 60]);

  // Sticky Scroll-Submerged 3-Chapter Journey
  const { scrollYProgress: storyScroll } = useScroll({
    target: storyRef,
    offset: ["start start", "end end"],
  });
  const smoothStory = useSpring(storyScroll, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });
  const stageScale = useTransform(smoothStory, [0, 0.5, 1], [0.98, 1.02, 1]);
  const photoZoom = useTransform(smoothStory, [0, 0.5, 1], [1.0, 1.07, 1.03]);

  useMotionValueEvent(smoothStory, "change", (latest) => {
    if (latest < 0.34) setActiveChapter(0);
    else if (latest < 0.68) setActiveChapter(1);
    else setActiveChapter(2);
  });

  // Warm Audiophile Web Audio Ambient Chord Synthesizer
  const toggleAudiophileSound = () => {
    if (audioPlaying) {
      if (gainNodeRef.current && audioCtxRef.current) {
        const now = audioCtxRef.current.currentTime;
        gainNodeRef.current.gain.cancelScheduledValues(now);
        gainNodeRef.current.gain.setTargetAtTime(0.0001, now, 0.15);
        setTimeout(() => {
          audioCtxRef.current?.close().catch(() => {});
          audioCtxRef.current = null;
          gainNodeRef.current = null;
        }, 350);
      }
      setAudioPlaying(false);
      return;
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.075, ctx.currentTime + 0.8);
      masterGain.connect(ctx.destination);

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(660, ctx.currentTime);
      filter.connect(masterGain);

      const freqs = [130.81, 196.0, 246.94, 293.66, 329.63];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = idx % 2 === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        oscGain.gain.setValueAtTime(idx === 0 ? 0.34 : 0.15, ctx.currentTime);
        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
      });

      audioCtxRef.current = ctx;
      gainNodeRef.current = masterGain;
      setAudioPlaying(true);
    } catch {
      setAudioPlaying(false);
    }
  };

  useEffect(() => {
    return () => {
      audioCtxRef.current?.close().catch(() => {});
    };
  }, []);

  const current = STORY_CHAPTERS[activeChapter];

  return (
    <div className="relative">
      {/* ============================================================ */}
      {/* 1. FULL-BLEED CINEMATIC EDITORIAL HERO (AI AVATAR + SYSTEM)  */}
      {/* ============================================================ */}
      <section
        ref={heroRef}
        className="relative min-h-[88vh] flex items-end lg:items-center overflow-hidden bg-slate-950"
      >
        {/* Full-Bleed 4K Parallax Artwork: AI Specialist Setting Up Flagship Music System */}
        <motion.div
          style={{ scale: heroImgScale, y: heroImgY }}
          className="absolute inset-0 z-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${BASE_PATH}/images/showcase/hero-avatar-setup.jpg`}
            alt="AI audio specialist calibrating a luxury flagship music system at AmpNxt Solutions"
            className="w-full h-full object-cover object-center"
          />
          {/* Refined Cool Blue-Slate Editorial Vignette for Crisp Typography Contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#040d21]/90 via-[#07193a]/58 to-[#06132b]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040d21]/90 via-transparent to-[#040d21]/35" />
        </motion.div>

        {/* Live 60fps Harmonic Blue Soundwave Flowing Over Lower Horizon */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 z-10 opacity-75">
          <AcousticWaveCanvas intensity={1.15} activeAudio={audioPlaying} />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            {/* Left Floating Glassmorphic Editorial Block */}
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/12 backdrop-blur-xl border border-sky-300/35 text-xs font-semibold text-sky-100 shadow-lg"
              >
                <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse shadow-[0_0_8px_#38bdf8]" />
                <span>
                  4.9★ Rated Showroom • Ghatkopar East, Mumbai • Pan-India
                  Delivery
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="text-4xl sm:text-5xl lg:text-[4rem] font-extrabold tracking-tight leading-[1.05] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]"
              >
                Premium audio.{" "}
                <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-blue-300 bg-clip-text text-transparent">
                  Precisely engineered
                </span>{" "}
                for your space.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.16 }}
                className="text-base sm:text-lg text-slate-200 max-w-xl leading-relaxed"
              >
                <strong className="text-white font-semibold">
                  {SITE_CONFIG.brandName}
                </strong>{" "}
                — <em>{SITE_CONFIG.tagline}.</em> Flagship new audio,
                bench-tested pre-owned amplifiers, and architectural Dolby Atmos
                home theatres.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24 }}
                className="flex flex-wrap items-center gap-3 pt-1"
              >
                <Link
                  href="/marketplace"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-400 hover:brightness-110 text-slate-950 text-sm font-bold shadow-[0_12px_32px_rgba(56,189,248,0.4)] transition"
                >
                  Explore Marketplace
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={toggleAudiophileSound}
                  className={`inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl backdrop-blur-xl border text-sm font-semibold transition cursor-pointer ${
                    audioPlaying
                      ? "bg-sky-400/25 border-sky-300 text-white shadow-[0_0_24px_rgba(56,189,248,0.45)]"
                      : "bg-white/10 hover:bg-white/18 border-white/25 text-white"
                  }`}
                >
                  {audioPlaying ? (
                    <>
                      <VolumeX className="w-4 h-4 text-sky-300" />
                      Mute Acoustic Pad
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 text-sky-300" />
                      Hear Acoustic Tone
                    </>
                  )}
                </button>

                <a
                  href={`tel:${SITE_CONFIG.callNumberHref}`}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/18 backdrop-blur-xl border border-white/20 text-white text-sm font-semibold transition"
                >
                  <Phone className="w-4 h-4 text-sky-300" />
                  {SITE_CONFIG.callNumberDisplay}
                </a>
              </motion.div>
            </div>

            {/* Right Floating Glass Acoustic Status Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.3 }}
              className="lg:col-span-5 lg:justify-self-end w-full max-w-md"
            >
              <div className="rounded-3xl p-5 bg-white/10 backdrop-blur-2xl border border-sky-200/30 shadow-[0_24px_60px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-sky-300">
                    <Waves className="w-3.5 h-3.5" />
                    Acoustic Specialist Setup
                  </span>
                  <span className="flex items-end gap-1 h-4">
                    {[60, 100, 75, 90].map((h, i) => (
                      <motion.span
                        key={i}
                        animate={{
                          height: audioPlaying
                            ? [`${h * 0.4}%`, `${h}%`, `${h * 0.5}%`]
                            : [`${h * 0.35}%`, `${h * 0.8}%`, `${h * 0.4}%`],
                        }}
                        transition={{
                          repeat: Infinity,
                          duration: 0.8 + i * 0.15,
                          ease: "easeInOut",
                        }}
                        className="w-1 rounded-full bg-sky-300"
                      />
                    ))}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <div className="rounded-2xl bg-slate-950/45 border border-white/10 p-3">
                    <p className="text-[10px] font-mono text-sky-300">WARRANTY</p>
                    <p className="text-sm font-bold text-white mt-0.5">1 Month</p>
                    <p className="text-[10px] text-slate-300">Pre-Owned</p>
                  </div>
                  <div className="rounded-2xl bg-slate-950/45 border border-white/10 p-3">
                    <p className="text-[10px] font-mono text-sky-300">DEMO</p>
                    <p className="text-sm font-bold text-white mt-0.5">Live A/B</p>
                    <p className="text-[10px] text-slate-300">Mumbai Base</p>
                  </div>
                  <div className="rounded-2xl bg-slate-950/45 border border-white/10 p-3">
                    <p className="text-[10px] font-mono text-sky-300">SHIPPING</p>
                    <p className="text-sm font-bold text-white mt-0.5">Pan-India</p>
                    <p className="text-[10px] text-slate-300">Boxed Courier</p>
                  </div>
                </div>

                <a
                  href="#consultation"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/15 hover:bg-white/25 border border-sky-200/30 text-white text-xs font-semibold transition"
                >
                  <Sparkles className="w-3.5 h-3.5 text-sky-300" />
                  Book a Personalized Showroom Demo
                </a>
              </div>
            </motion.div>
          </div>

          {/* Scroll Cue */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-10 flex items-center justify-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-sky-200/80"
          >
            <span>Scroll to Immerse in Our Craft</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.6 }}
            >
              <ChevronDown className="w-4 h-4 text-sky-300" />
            </motion.span>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. APPLE-STYLE STICKY SCROLL-SUBMERGED 4K VISUAL JOURNEY     */}
      {/* ============================================================ */}
      <section
        ref={storyRef}
        className="relative h-[250vh] sm:h-[270vh]"
        aria-label="Immersive Scroll-Scrubbed Visual Showcase"
      >
        <div className="sticky top-16 sm:top-20 min-h-[82vh] flex items-center py-6 sm:py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div
              style={{ scale: stageScale }}
              className="relative rounded-[2.25rem] overflow-hidden border border-white/85 shadow-[0_32px_90px_-20px_rgba(15,23,42,0.38)] bg-slate-950"
            >
              {/* 4K Photorealistic Stage Background with Smooth Cross-Fade & Parallax Zoom */}
              <div className="relative aspect-[16/10] sm:aspect-[16/9] max-h-[640px] w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0.25 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                    className="absolute inset-0"
                  >
                    <motion.img
                      src={current.image}
                      alt={current.imageAlt}
                      style={{ scale: photoZoom }}
                      className="w-full h-full object-cover object-center"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Cool Blue-Slate Glass Vignettes */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#040d21]/95 via-[#071836]/40 to-[#040d21]/30" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#040d21]/80 via-transparent to-transparent" />

                {/* Top Floating Chapter Switcher Pills */}
                <div className="absolute top-4 sm:top-6 inset-x-4 sm:inset-x-6 z-20 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/60 backdrop-blur-xl border border-sky-300/35 text-[11px] font-mono font-semibold text-sky-200">
                    <span className="w-2 h-2 rounded-full bg-sky-400" />
                    {current.eyebrow}
                  </span>

                  <div className="flex items-center gap-1.5 bg-slate-950/55 backdrop-blur-xl border border-white/15 p-1 rounded-2xl">
                    {STORY_CHAPTERS.map((ch, idx) => (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => setActiveChapter(idx)}
                        className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold transition cursor-pointer ${
                          idx === activeChapter
                            ? "bg-sky-400 text-slate-950 shadow-[0_0_16px_rgba(56,189,248,0.5)]"
                            : "text-sky-100/80 hover:text-white hover:bg-white/10"
                        }`}
                      >
                        {ch.shortLabel}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Bottom Floating Frosted Glass Story Overlay */}
                <div className="absolute bottom-4 sm:bottom-7 inset-x-4 sm:inset-x-7 z-20">
                  <div className="rounded-3xl p-5 sm:p-6 bg-white/10 backdrop-blur-2xl border border-sky-200/30 shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.25)] grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
                    <div className="lg:col-span-7">
                      <motion.div
                        key={current.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                      >
                        <h2 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
                          <span className="text-sky-300 font-mono mr-2">
                            {current.step}.
                          </span>
                          {current.title}
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-200 mt-2 leading-relaxed max-w-2xl">
                          {current.description}
                        </p>
                      </motion.div>
                    </div>

                    <div className="lg:col-span-5 grid grid-cols-3 gap-2">
                      {[current.metricA, current.metricB, current.metricC].map(
                        (m) => (
                          <div
                            key={m.label}
                            className="rounded-2xl bg-slate-950/55 border border-sky-200/20 p-2.5 sm:p-3"
                          >
                            <p className="text-[9px] sm:text-[10px] font-mono text-sky-300 tracking-wider">
                              {m.label}
                            </p>
                            <p className="text-xs sm:text-sm font-bold text-white mt-0.5 leading-tight">
                              {m.value}
                            </p>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. VISUAL SIGNATURE SHOWCASE CARDS (REAL 4K GRAPHICS)        */}
      {/* ============================================================ */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STORY_CHAPTERS.map((card) => (
              <Link
                key={card.id}
                href={
                  card.id === "amplifier"
                    ? "/marketplace"
                    : card.id === "cinema"
                    ? "/services#home-theatre"
                    : "/contact"
                }
                className="glass-card rounded-3xl overflow-hidden group flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[11px] font-semibold text-white">
                    {card.shortLabel}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-700 transition leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                    Explore More <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
