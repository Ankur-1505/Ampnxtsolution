"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Phone,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
  Waves,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { AcousticWaveCanvas } from "@/components/AcousticWaveCanvas";

const CHAPTERS = [
  {
    step: "01",
    badge: "PURE DIRECT • FLAGSHIP NEW",
    title: "Reference Amplifiers, Matched to Your Room",
    subtitle:
      "Marantz, Denon, Yamaha, NAD, KEF & JBL — paired by speaker impedance, room acoustics, and musical warmth.",
    db: "-24.0 dB",
    mode: "PURE STEREO",
    source: "PHONO / DAC",
    stat: "4–8 Ω Matched",
  },
  {
    step: "02",
    badge: "BENCH VERIFIED • TESTED PRE-OWNED",
    title: "Unopened Internals. Sustained Thermal Load Testing.",
    subtitle:
      "Every client-exchanged amplifier is tested across all channels under real load, backed by a 1-month warranty & live demo at Ghatkopar East.",
    db: "-16.5 dB",
    mode: "9.2 BENCH LOAD",
    source: "HDMI 2.1 eARC",
    stat: "1-Mo Warranty",
  },
  {
    step: "03",
    badge: "DOLBY ATMOS • PAN-INDIA DELIVERY",
    title: "Custom Cinema Rooms & Boxed Nationwide Shipping",
    subtitle:
      "5.1.2 & 7.1.4 overhead Dolby Atmos installation in Mumbai, plus live video-verified boxed courier dispatch across India.",
    db: "-10.5 dB",
    mode: "DOLBY ATMOS",
    source: "5.1.2 CINEMA",
    stat: "Pan-India Boxed",
  },
];

export function FlagshipAmplifierStage() {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  // Scroll-scrubbed 3D Amplifier Motion
  const ampScale = useTransform(smoothProgress, [0, 0.5, 1], [0.94, 1.03, 0.99]);
  const ampRotateX = useTransform(smoothProgress, [0, 0.5, 1], [8, 0, -4]);
  const ampY = useTransform(smoothProgress, [0, 0.5, 1], [24, 0, -14]);
  const volumeDialRotate = useTransform(smoothProgress, [0, 1], [-110, 130]);
  const inputDialRotate = useTransform(smoothProgress, [0, 0.5, 1], [-45, 0, 55]);
  const glowScale = useTransform(smoothProgress, [0, 0.5, 1], [0.85, 1.18, 1.05]);
  const glowOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0.45, 0.9, 0.7]);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (latest < 0.34) setActiveChapter(0);
    else if (latest < 0.68) setActiveChapter(1);
    else setActiveChapter(2);
  });

  // Warm Audiophile Web Audio Ambient Chord Demo (zero external audio files)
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
      masterGain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.8);
      masterGain.connect(ctx.destination);

      // Warm hi-fi harmonic triad (C3, G3, B3, D4, E4) with gentle low-pass warmth
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(680, ctx.currentTime);
      filter.connect(masterGain);

      const freqs = [130.81, 196.0, 246.94, 293.66, 329.63];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = idx % 2 === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        oscGain.gain.setValueAtTime(idx === 0 ? 0.35 : 0.16, ctx.currentTime);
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

  const chapter = CHAPTERS[activeChapter];

  return (
    <div className="relative">
      {/* ======================================================= */}
      {/* 1. IMMERSIVE ARRIVAL HERO WITH LIVE 60FPS SOUNDWAVE     */}
      {/* ======================================================= */}
      <section className="relative min-h-[82vh] flex flex-col justify-center overflow-hidden pt-10 pb-12 sm:pt-14 sm:pb-16">
        {/* Live Animated Harmonic Soundwave Canvas */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[340px] sm:h-[420px] -z-10 opacity-90">
          <AcousticWaveCanvas
            intensity={1 + activeChapter * 0.15}
            activeAudio={audioPlaying}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center space-y-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs font-semibold text-slate-800 border border-white/90 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
            <span>
              4.9★ Rated Showroom • Ghatkopar East, Mumbai • Pan-India Boxed
              Delivery
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-6xl lg:text-[4.35rem] font-extrabold tracking-tight leading-[1.04] text-dual-tone max-w-5xl mx-auto"
          >
            {SITE_CONFIG.corePromise}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed"
          >
            <strong className="text-slate-900 font-semibold">
              {SITE_CONFIG.brandName}
            </strong>{" "}
            — <em>{SITE_CONFIG.tagline}.</em> Flagship new amplifiers,
            bench-tested pre-owned AV receivers, and custom Dolby Atmos rooms.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center justify-center gap-3 pt-2"
          >
            <Link
              href="/marketplace"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-slate-950 via-blue-800 to-sky-700 hover:brightness-110 text-white text-sm font-semibold shadow-xl shadow-blue-900/25 transition"
            >
              Explore Marketplace
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={toggleAudiophileSound}
              className={`inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-semibold transition cursor-pointer ${
                audioPlaying
                  ? "bg-sky-500 text-slate-950 shadow-[0_0_28px_rgba(56,189,248,0.55)]"
                  : "glass-panel text-slate-900 hover:border-sky-300 hover:text-blue-700"
              }`}
            >
              {audioPlaying ? (
                <>
                  <VolumeX className="w-4 h-4" />
                  Mute Acoustic Pad
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-blue-700" />
                  Hear Acoustic Tone
                </>
              )}
            </button>

            <a
              href={`tel:${SITE_CONFIG.callNumberHref}`}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl glass-panel text-slate-700 hover:text-blue-700 text-sm font-semibold transition"
            >
              <Phone className="w-4 h-4 text-blue-700" />
              {SITE_CONFIG.callNumberDisplay}
            </a>
          </motion.div>

          {/* Subtle Scroll-to-Immerse Cue */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.7 }}
            className="pt-8 flex flex-col items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500"
          >
            <span>Scroll to Experience the Amplifier</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            >
              <ChevronDown className="w-5 h-5 text-blue-700" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ======================================================= */}
      {/* 2. APPLE-STYLE STICKY SCROLL-SUBMERGED AMPLIFIER STAGE  */}
      {/* ======================================================= */}
      <section
        ref={scrollContainerRef}
        className="relative h-[240vh] sm:h-[260vh]"
        aria-label="Interactive Scroll-Scrubbed Flagship Amplifier Showcase"
      >
        <div className="sticky top-16 sm:top-20 min-h-[82vh] flex items-center py-6 sm:py-10 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="relative rounded-[2.25rem] p-5 sm:p-8 lg:p-10 bg-gradient-to-br from-[#060f24] via-[#0a1c3f] to-[#081630] border border-sky-300/30 shadow-[0_36px_100px_-20px_rgba(15,23,42,0.55)] overflow-hidden">
              {/* Dynamic Scroll-Linked Acoustic Halo behind Amplifier */}
              <motion.div
                style={{ scale: glowScale, opacity: glowOpacity }}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[320px] rounded-full bg-gradient-to-r from-blue-600/35 via-sky-400/35 to-cyan-300/30 blur-[95px]"
              />

              {/* Subtle Live Wave Backdrop inside Dark Glass Stage */}
              <div className="pointer-events-none absolute inset-0 opacity-45">
                <AcousticWaveCanvas
                  intensity={0.9 + activeChapter * 0.25}
                  activeAudio={audioPlaying}
                />
              </div>

              {/* Top Chapter Progress Dots + Interactive Jump Buttons */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-sky-200/15">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-400/15 border border-sky-300/30 text-sky-300 font-mono text-[11px] font-semibold">
                    <Waves className="w-3.5 h-3.5" />
                    {chapter.badge}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {CHAPTERS.map((ch, idx) => (
                    <button
                      key={ch.step}
                      type="button"
                      onClick={() => setActiveChapter(idx)}
                      className={`px-3 py-1 rounded-full text-[11px] font-mono font-semibold transition cursor-pointer ${
                        idx === activeChapter
                          ? "bg-sky-400 text-slate-950 shadow-[0_0_16px_rgba(56,189,248,0.6)]"
                          : "bg-white/10 text-sky-200/75 hover:bg-white/15"
                      }`}
                    >
                      {ch.step}
                    </button>
                  ))}
                </div>
              </div>

              {/* MAIN STAGE: HYPER-DETAILED MACHINED FLAGSHIP AV AMPLIFIER */}
              <div
                className="relative z-10 py-6 sm:py-8"
                style={{ perspective: "1200px" }}
              >
                <motion.div
                  style={{
                    scale: ampScale,
                    rotateX: ampRotateX,
                    y: ampY,
                  }}
                  className="max-w-4xl mx-auto"
                >
                  {/* Machined Brushed-Titanium & Obsidian Chassis */}
                  <div className="relative rounded-3xl p-4 sm:p-7 bg-gradient-to-b from-[#1d2b44] via-[#101a2e] to-[#0a1120] border border-sky-200/25 shadow-[0_30px_70px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.28)]">
                    {/* Top Cooling Ventilation Louvers */}
                    <div className="flex justify-center gap-1.5 mb-4 opacity-50">
                      {Array.from({ length: 22 }).map((_, i) => (
                        <span
                          key={i}
                          className="h-1 w-3 rounded-full bg-slate-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]"
                        />
                      ))}
                    </div>

                    {/* Faceplate Controls Grid */}
                    <div className="grid grid-cols-12 gap-4 sm:gap-6 items-center py-2 sm:py-4">
                      {/* LEFT MACHINED INPUT SELECTOR DIAL */}
                      <div className="col-span-3 flex flex-col items-center">
                        <div className="relative w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-slate-700 via-slate-900 to-black p-1.5 shadow-[0_14px_30px_rgba(0,0,0,0.6),inset_0_1px_2px_rgba(255,255,255,0.3)] border border-sky-300/25">
                          <motion.div
                            style={{ rotate: inputDialRotate }}
                            className="w-full h-full rounded-full bg-gradient-to-tr from-[#0c1424] via-[#1d2d4a] to-[#2c436b] border border-slate-600/80 flex items-center justify-center relative"
                          >
                            <span className="absolute top-2 w-1 h-3.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
                            <span className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-slate-950/90 border border-slate-700/70" />
                          </motion.div>
                        </div>
                        <span className="mt-2.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] text-sky-200/80">
                          Input • {chapter.source}
                        </span>
                      </div>

                      {/* CENTER SIGNATURE CIRCULAR OLED PORTHOLE + TWIN BLUE VU METERS */}
                      <div className="col-span-6 flex flex-col items-center">
                        <div className="flex items-center justify-center gap-3 sm:gap-5 w-full">
                          {/* Left Blue LED VU Meter */}
                          <div className="hidden sm:flex items-end gap-1 h-16">
                            {[45, 72, 88, 64, 92].map((h, i) => (
                              <motion.span
                                key={`l-${i}`}
                                animate={{
                                  height: audioPlaying
                                    ? [`${h * 0.45}%`, `${h}%`, `${h * 0.6}%`]
                                    : [`${h * 0.35}%`, `${h * 0.72}%`, `${h * 0.4}%`],
                                }}
                                transition={{
                                  repeat: Infinity,
                                  duration: 0.9 + i * 0.14,
                                  ease: "easeInOut",
                                }}
                                className="w-1.5 rounded-full bg-gradient-to-t from-blue-600 via-sky-400 to-cyan-200 shadow-[0_0_8px_rgba(56,189,248,0.65)]"
                              />
                            ))}
                          </div>

                          {/* Recessed Marantz-Inspired Circular OLED Porthole Display */}
                          <div className="relative w-32 h-32 sm:w-44 sm:h-44 rounded-full p-[3px] bg-gradient-to-b from-sky-300/80 via-blue-500/60 to-slate-800 shadow-[0_0_40px_rgba(56,189,248,0.35)] shrink-0">
                            <div className="w-full h-full rounded-full bg-[#030916] border border-sky-400/30 shadow-[inset_0_0_26px_rgba(56,189,248,0.28)] flex flex-col items-center justify-center text-center px-3">
                              <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.22em] text-sky-400">
                                AMPNXT REF
                              </span>
                              <motion.span
                                key={chapter.db}
                                initial={{ opacity: 0, scale: 0.92 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3 }}
                                className="text-xl sm:text-3xl font-extrabold font-mono text-white tracking-tight mt-0.5"
                              >
                                {chapter.db}
                              </motion.span>
                              <span className="text-[10px] sm:text-[11px] font-mono text-cyan-300 mt-1">
                                {chapter.mode}
                              </span>
                            </div>
                          </div>

                          {/* Right Blue LED VU Meter */}
                          <div className="hidden sm:flex items-end gap-1 h-16">
                            {[92, 64, 88, 72, 45].map((h, i) => (
                              <motion.span
                                key={`r-${i}`}
                                animate={{
                                  height: audioPlaying
                                    ? [`${h * 0.5}%`, `${h}%`, `${h * 0.55}%`]
                                    : [`${h * 0.35}%`, `${h * 0.72}%`, `${h * 0.4}%`],
                                }}
                                transition={{
                                  repeat: Infinity,
                                  duration: 0.85 + i * 0.16,
                                  ease: "easeInOut",
                                }}
                                className="w-1.5 rounded-full bg-gradient-to-t from-blue-600 via-sky-400 to-cyan-200 shadow-[0_0_8px_rgba(56,189,248,0.65)]"
                              />
                            ))}
                          </div>
                        </div>

                        {/* Status LED Micro-Strip */}
                        <div className="mt-4 flex items-center gap-4 text-[10px] font-mono text-slate-300">
                          <span className="inline-flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                            {chapter.stat}
                          </span>
                          <span className="text-slate-600">|</span>
                          <span className="text-sky-300">9.2 CH DISCRETE</span>
                        </div>
                      </div>

                      {/* RIGHT MACHINED MASTER VOLUME DIAL (Rotates on Scroll!) */}
                      <div className="col-span-3 flex flex-col items-center">
                        <div className="relative w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-slate-700 via-slate-900 to-black p-1.5 shadow-[0_14px_30px_rgba(0,0,0,0.6),inset_0_1px_2px_rgba(255,255,255,0.3)] border border-sky-300/35">
                          <motion.div
                            style={{ rotate: volumeDialRotate }}
                            className="w-full h-full rounded-full bg-gradient-to-tr from-[#0c1424] via-[#1d2d4a] to-[#2c436b] border border-sky-400/50 flex items-center justify-center relative"
                          >
                            <span className="absolute top-2 w-1.5 h-4 rounded-full bg-cyan-300 shadow-[0_0_10px_#67e8f9]" />
                            <span className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-slate-950/90 border border-slate-700/70" />
                          </motion.div>
                        </div>
                        <span className="mt-2.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] text-sky-200/80">
                          Master Gain
                        </span>
                      </div>
                    </div>

                    {/* Machined Isolation Feet */}
                    <div className="mt-4 flex justify-between px-8 sm:px-14">
                      <span className="w-12 h-2.5 rounded-b-lg bg-gradient-to-b from-slate-600 to-slate-900 border-x border-b border-sky-200/20" />
                      <span className="w-12 h-2.5 rounded-b-lg bg-gradient-to-b from-slate-600 to-slate-900 border-x border-b border-sky-200/20" />
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* BOTTOM SCROLL-SYNCED CHAPTER STORY BAR */}
              <div className="relative z-10 mt-2 pt-5 border-t border-sky-200/15 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                <div className="md:col-span-8">
                  <motion.div
                    key={chapter.step}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      <span className="text-sky-400 font-mono mr-2">
                        {chapter.step}.
                      </span>
                      {chapter.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed max-w-2xl">
                      {chapter.subtitle}
                    </p>
                  </motion.div>
                </div>

                <div className="md:col-span-4 flex flex-wrap md:justify-end gap-2.5">
                  <a
                    href="#consultation"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 text-xs font-bold transition shadow-[0_0_20px_rgba(56,189,248,0.4)]"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Book Live Demo
                  </a>
                  <Link
                    href="/marketplace"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold transition"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-sky-300" />
                    View Stock
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
