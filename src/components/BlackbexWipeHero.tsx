"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

interface HeroSlide {
  id: string;
  index: string;
  theme: "cobalt" | "light" | "obsidian";
  bgStyle: string;
  spotlightColor: string;
  watermarkTop: string;
  watermarkBottom: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  taglineLine1: string;
  taglineLine2: string;
  specChip: string;
  ctaLabel: string;
  ctaHref: string;
  cardTitle: string;
  cardSubtitle: string;
  cardPrice: string;
  image: string;
  imageAlt: string;
}

const SLIDES: HeroSlide[] = [
  {
    id: "cobalt-amp",
    index: "01",
    theme: "cobalt",
    bgStyle:
      "radial-gradient(ellipse 75% 65% at 68% 36%, #2563EB 0%, #173382 44%, #091538 82%, #050C24 100%)",
    spotlightColor: "rgba(96, 165, 250, 0.34)",
    watermarkTop: "MARANTZ",
    watermarkBottom: "SERIES",
    eyebrow: "BENCH-TESTED PRE-OWNED & NEW",
    titleLine1: "AMPNXT",
    titleLine2: "FLAGSHIP AVR",
    taglineLine1: "Feel Every Detail.",
    taglineLine2: "Unopened, Load-Tested Reference Audio.",
    specChip: "9.2 CH · 125W/CH · 1-MO WARRANTY",
    ctaLabel: "EXPLORE STOCK",
    ctaHref: "/marketplace?category=amplifiers",
    cardTitle: "Marantz SR7015",
    cardSubtitle: "9.2 Ch • 8K Atmos",
    cardPrice: "1-Mo Warranty",
    image: `${BASE_PATH}/images/showcase/flagship-amp-macro.jpg`,
    imageAlt: "Flagship brushed-titanium AV amplifier on frosted glass",
  },
  {
    id: "light-living",
    index: "02",
    theme: "light",
    bgStyle:
      "radial-gradient(ellipse 80% 70% at 66% 34%, #FFFFFF 0%, #F1F6FD 48%, #DDE9F8 88%, #CFDEF3 100%)",
    spotlightColor: "rgba(59, 130, 246, 0.14)",
    watermarkTop: "LIVING",
    watermarkBottom: "HI-FI",
    eyebrow: "ARCHITECTURAL STEREO & CALIBRATION",
    titleLine1: "PURE",
    titleLine2: "ACOUSTICS",
    taglineLine1: "Sound in Its Purest State.",
    taglineLine2: "Impedance-Matched for Mumbai Homes.",
    specChip: "4–8 Ω MATCHED · LIVE A/B DEMO",
    ctaLabel: "BOOK LIVE DEMO",
    ctaHref: "#consultation",
    cardTitle: "Living Room Hi-Fi",
    cardSubtitle: "4–8 Ω Matched",
    cardPrice: "Ghatkopar Demo",
    image: `${BASE_PATH}/images/showcase/hero-luxury-living-room.jpg`,
    imageAlt: "Sunlit luxury hi-fi living room with floorstanding speakers",
  },
  {
    id: "obsidian-atmos",
    index: "03",
    theme: "obsidian",
    bgStyle:
      "radial-gradient(ellipse 75% 65% at 64% 38%, #1E2D4A 0%, #0D1629 48%, #050914 86%, #02050C 100%)",
    spotlightColor: "rgba(56, 189, 248, 0.24)",
    watermarkTop: "DOLBY",
    watermarkBottom: "ATMOS",
    eyebrow: "CUSTOM CINEMA & PAN-INDIA COURIER",
    titleLine1: "CINEMA",
    titleLine2: "ATMOS 5.1.2",
    taglineLine1: "Immerse Your Space.",
    taglineLine2: "Mumbai Setup • Pan-India Boxed Delivery.",
    specChip: "5.1.2 / 7.1.4 · PAN-INDIA BOXED",
    ctaLabel: "PLAN THEATRE",
    ctaHref: "/services#home-theatre",
    cardTitle: "Dolby Atmos Room",
    cardSubtitle: "5.1.2 / 7.1.4 Setup",
    cardPrice: "Pan-India Boxed",
    image: `${BASE_PATH}/images/showcase/luxury-atmos-cinema.jpg`,
    imageAlt: "Luxury modern Dolby Atmos home theatre living room",
  },
];

const CURTAIN_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];
const AUTOPLAY_MS = 7500;

export function BlackbexWipeHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);

  // Subtle 3D cursor-reactive tilt for the floating hardware showcase
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 120,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 120,
    damping: 22,
  });

  const handlePointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setPaused(false);
  };

  const selectSlide = (nextIdx: number) => {
    if (nextIdx === activeIndex) return;
    setDirection(nextIdx > activeIndex ? 1 : -1);
    setPrevIndex(activeIndex);
    setActiveIndex(nextIdx);
  };

  const handlePrev = () => {
    const nextIdx = (activeIndex - 1 + SLIDES.length) % SLIDES.length;
    setDirection(-1);
    setPrevIndex(activeIndex);
    setActiveIndex(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % SLIDES.length;
    setDirection(1);
    setPrevIndex(activeIndex);
    setActiveIndex(nextIdx);
  };

  // Gentle auto-advance (pauses automatically when user hovers hero)
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setPrevIndex((prev) => {
        const next = (prev + 1) % SLIDES.length;
        setActiveIndex(next);
        return prev;
      });
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, activeIndex]);

  const slide = SLIDES[activeIndex];
  const prevSlide = SLIDES[prevIndex];
  const isLight = slide.theme === "light";

  const waHref = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.brandName}, I'd like to book a live demo or enquire about ${slide.cardTitle}.`
  );

  return (
    <section
      onMouseMove={handlePointerMove}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={handlePointerLeave}
      className="relative w-full min-h-[calc(100vh-4rem)] flex flex-col justify-between overflow-hidden select-none"
      aria-label="Interactive Theme-Wipe Product Showcase"
    >
      {/* LAYER 0: Outgoing Theme Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0"
        style={{ background: prevSlide.bgStyle }}
      />

      {/* LAYER 1: Incoming Full-Height Directional Curtain Wipe */}
      <AnimatePresence initial={false} mode="sync">
        <motion.div
          key={slide.id}
          aria-hidden="true"
          initial={{
            clipPath:
              direction === 1
                ? "inset(0% 0% 0% 100%)"
                : "inset(0% 100% 0% 0%)",
          }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 0.72, ease: CURTAIN_EASE }}
          className="absolute inset-0 z-0"
          style={{ background: slide.bgStyle }}
        />
      </AnimatePresence>

      {/* LAYER 1.5: Architectural Studio Lighting Beam + Micro-Grid Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      >
        <div
          className="absolute -top-36 right-[8%] w-[640px] h-[640px] rounded-full blur-[120px] transition-colors duration-700"
          style={{ background: slide.spotlightColor }}
        />
        <div
          className={`absolute inset-0 ${
            isLight ? "opacity-[0.035]" : "opacity-[0.06]"
          }`}
          style={{
            backgroundSize: "48px 48px",
            backgroundImage: isLight
              ? "linear-gradient(to right, #0f172a 1px, transparent 1px), linear-gradient(to bottom, #0f172a 1px, transparent 1px)"
              : "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          }}
        />
      </div>

      {/* LAYER 2: Giant 2-Line Background Watermark Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] flex flex-col items-center justify-center overflow-hidden px-4"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`wm-${slide.id}`}
            initial={{ opacity: 0, x: direction * 75 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -55 }}
            transition={{ duration: 0.65, ease: CURTAIN_EASE }}
            className="text-center leading-[0.84] font-black uppercase tracking-[0.07em]"
          >
            <span
              className={`block text-[clamp(4.5rem,17.5vw,15rem)] ${
                isLight ? "text-slate-900/[0.055]" : "text-white/[0.065]"
              }`}
            >
              {slide.watermarkTop}
            </span>
            <span
              className={`block text-[clamp(4.5rem,17.5vw,15rem)] ${
                isLight ? "text-blue-900/[0.045]" : "text-sky-200/[0.055]"
              }`}
            >
              {slide.watermarkBottom}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* LAYER 3: Main Asymmetric 3-Zone Hero Stage */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex items-center py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center w-full">
          {/* Left Content Column */}
          <div className="lg:col-span-5 space-y-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${slide.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-8 h-[1.5px] rounded-full ${
                      isLight ? "bg-blue-700" : "bg-sky-300"
                    }`}
                  />
                  <p
                    className={`text-[11px] font-bold uppercase tracking-[0.26em] ${
                      isLight ? "text-blue-700" : "text-sky-300"
                    }`}
                  >
                    {slide.eyebrow}
                  </p>
                </div>

                <h1 className="text-5xl sm:text-6xl lg:text-[4.4rem] font-black uppercase tracking-[-0.03em] leading-[0.94]">
                  <span
                    className={`block bg-clip-text text-transparent ${
                      isLight
                        ? "bg-gradient-to-b from-slate-950 to-slate-700"
                        : "bg-gradient-to-b from-white via-white to-sky-100/85"
                    }`}
                  >
                    {slide.titleLine1}
                  </span>
                  <span
                    className={`block bg-clip-text text-transparent ${
                      isLight
                        ? "bg-gradient-to-r from-blue-700 to-sky-600"
                        : "bg-gradient-to-r from-sky-300 via-cyan-200 to-blue-200"
                    }`}
                  >
                    {slide.titleLine2}
                  </span>
                </h1>

                <div
                  className={`text-sm sm:text-base leading-relaxed font-medium max-w-md ${
                    isLight ? "text-slate-600" : "text-slate-200/90"
                  }`}
                >
                  <p>{slide.taglineLine1}</p>
                  <p className={isLight ? "text-slate-500" : "text-sky-100/75"}>
                    {slide.taglineLine2}
                  </p>
                </div>

                {/* Sharp Luxury CTAs */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    href={slide.ctaHref}
                    className={`group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-xs sm:text-sm font-extrabold uppercase tracking-[0.13em] shadow-2xl transition-all duration-300 ${
                      isLight
                        ? "bg-slate-950 hover:bg-blue-700 text-white shadow-slate-950/25"
                        : "bg-white hover:bg-sky-50 text-slate-950 shadow-black/35"
                    }`}
                  >
                    <span>{slide.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-xs sm:text-sm font-bold border backdrop-blur-xl transition ${
                      isLight
                        ? "border-slate-300/90 bg-white/80 text-slate-900 hover:border-blue-600 hover:text-blue-700"
                        : "border-white/25 bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center-Right Seamless 3D-Tilt Hardware Showcase */}
          <div
            className="lg:col-span-6 flex flex-col items-center"
            style={{ perspective: "1200px" }}
          >
            <div className="relative w-full max-w-[600px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`visual-${slide.id}`}
                  initial={{
                    opacity: 0,
                    x: direction * 70,
                    scale: 0.93,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    x: direction * -55,
                    scale: 0.95,
                  }}
                  transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                  style={{ rotateX, rotateY }}
                  className="relative"
                >
                  {/* Razor-Thin Specular Rimless Glass Frame */}
                  <motion.div
                    animate={{ y: [0, -7, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 6,
                      ease: "easeInOut",
                    }}
                    className={`relative rounded-[1.85rem] overflow-hidden aspect-[16/10] shadow-[0_48px_100px_-24px_rgba(0,0,0,0.62)] ${
                      isLight
                        ? "ring-1 ring-slate-900/10"
                        : "ring-1 ring-white/25"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={slide.image}
                      alt={slide.imageAlt}
                      className="w-full h-full object-cover object-center"
                    />

                    {/* Subtle Top Specular Glass Sheen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/35 via-transparent to-white/15"
                    />

                    {/* Minimal Frosted Micro-Spec Pill Inside Bottom-Left */}
                    <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/60 backdrop-blur-xl border border-white/20 text-[10px] font-mono font-semibold tracking-[0.14em] text-sky-100">
                      <ShieldCheck className="w-3.5 h-3.5 text-sky-300" />
                      <span>{slide.specChip}</span>
                    </div>

                    {/* Minimal Index Corner Stamp */}
                    <span className="absolute top-4 right-4 text-[11px] font-mono font-bold tracking-widest text-white/85 bg-slate-950/45 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15">
                      {slide.index} / 03
                    </span>
                  </motion.div>

                  {/* Grounded Ambient Studio Shadow */}
                  <div
                    aria-hidden="true"
                    className={`mx-auto mt-5 w-3/4 h-5 rounded-full blur-2xl ${
                      isLight ? "bg-slate-900/20" : "bg-black/65"
                    }`}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Crisp Pagination Dots */}
            <div className="mt-2 flex items-center gap-2.5">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => selectSlide(idx)}
                  aria-label={`Show ${s.cardTitle}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? isLight
                        ? "w-9 bg-slate-950"
                        : "w-9 bg-white shadow-[0_0_12px_rgba(255,255,255,0.65)]"
                      : isLight
                      ? "w-2 bg-slate-400/55 hover:bg-slate-600"
                      : "w-2 bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Vertical Social & Contact Rail */}
          <div className="hidden lg:flex lg:col-span-1 flex-col items-end justify-end gap-2.5 self-end pb-8">
            <a
              href={SITE_CONFIG.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={`w-9 h-9 rounded-full border backdrop-blur-md flex items-center justify-center text-[10px] font-bold transition ${
                isLight
                  ? "border-slate-300 bg-white/75 text-slate-800 hover:bg-slate-950 hover:text-white"
                  : "border-white/20 bg-white/10 text-white hover:bg-white hover:text-slate-950"
              }`}
            >
              IG
            </a>
            <a
              href={SITE_CONFIG.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className={`w-9 h-9 rounded-full border backdrop-blur-md flex items-center justify-center text-[10px] font-bold transition ${
                isLight
                  ? "border-slate-300 bg-white/75 text-slate-800 hover:bg-slate-950 hover:text-white"
                  : "border-white/20 bg-white/10 text-white hover:bg-white hover:text-slate-950"
              }`}
            >
              FB
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className={`w-9 h-9 rounded-full border backdrop-blur-md flex items-center justify-center transition ${
                isLight
                  ? "border-slate-300 bg-white/75 text-slate-800 hover:bg-slate-950 hover:text-white"
                  : "border-white/20 bg-white/10 text-white hover:bg-white hover:text-slate-950"
              }`}
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <a
              href={`tel:${SITE_CONFIG.callNumberHref}`}
              aria-label="Call AmpNxt Solutions"
              className={`w-9 h-9 rounded-full border backdrop-blur-md flex items-center justify-center transition ${
                isLight
                  ? "border-slate-300 bg-white/75 text-slate-800 hover:bg-slate-950 hover:text-white"
                  : "border-white/20 bg-white/10 text-white hover:bg-white hover:text-slate-950"
              }`}
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* LAYER 4: Bottom Liquid-Glass Product Switcher Dock with Live Progress Bar */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 pb-6 sm:pb-8 w-full">
        <div
          className={`rounded-3xl p-2 sm:p-2.5 backdrop-blur-2xl border flex items-center gap-2 sm:gap-3 shadow-[0_24px_54px_-16px_rgba(0,0,0,0.35)] ${
            isLight
              ? "bg-white/70 border-white/95 shadow-slate-900/10"
              : "bg-white/[0.08] border-white/20 shadow-black/40"
          }`}
        >
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous showcase theme"
            className={`w-10 h-10 rounded-2xl border flex items-center justify-center shrink-0 transition cursor-pointer ${
              isLight
                ? "border-slate-200 bg-white text-slate-800 hover:bg-slate-950 hover:text-white"
                : "border-white/15 bg-white/10 text-white hover:bg-white/25"
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-2.5 flex-1">
            {SLIDES.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectSlide(idx)}
                  className={`relative overflow-hidden rounded-2xl p-2.5 flex items-center gap-3 text-left transition-all duration-300 border cursor-pointer focus:outline-none ${
                    active
                      ? isLight
                        ? "bg-white border-blue-600/35 shadow-[0_12px_28px_-10px_rgba(15,23,42,0.18)]"
                        : "bg-white/20 border-white/45 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.45)]"
                      : isLight
                      ? "bg-white/45 border-transparent hover:bg-white/80 opacity-80 hover:opacity-100"
                      : "bg-white/[0.05] border-transparent hover:bg-white/12 opacity-75 hover:opacity-100"
                  }`}
                >
                  <div className="w-16 h-12 rounded-xl overflow-hidden shrink-0 bg-slate-900 ring-1 ring-white/15">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.cardTitle}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <p
                        className={`text-xs font-bold truncate ${
                          isLight ? "text-slate-950" : "text-white"
                        }`}
                      >
                        {item.cardTitle}
                      </p>
                      <span
                        className={`text-[10px] font-mono font-bold ${
                          isLight ? "text-slate-400" : "text-sky-200/70"
                        }`}
                      >
                        {item.index}
                      </span>
                    </div>
                    <p
                      className={`text-[10px] truncate ${
                        isLight ? "text-slate-500" : "text-sky-100/80"
                      }`}
                    >
                      {item.cardSubtitle}
                    </p>
                    <p
                      className={`text-[11px] font-bold mt-0.5 ${
                        isLight ? "text-blue-700" : "text-sky-300"
                      }`}
                    >
                      {item.cardPrice}
                    </p>
                  </div>

                  {/* Razor-Thin Auto-Progress Indicator on Active Card */}
                  {active && (
                    <motion.span
                      key={`prog-${slide.id}-${paused ? "p" : "r"}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused ? 0.35 : 1 }}
                      transition={{
                        duration: paused ? 0.3 : AUTOPLAY_MS / 1000,
                        ease: "linear",
                      }}
                      className={`absolute bottom-0 left-0 right-0 h-[2px] origin-left ${
                        isLight
                          ? "bg-blue-700"
                          : "bg-gradient-to-r from-sky-300 to-white"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next showcase theme"
            className={`w-10 h-10 rounded-2xl border flex items-center justify-center shrink-0 transition cursor-pointer ${
              isLight
                ? "border-slate-200 bg-white text-slate-800 hover:bg-slate-950 hover:text-white"
                : "border-white/15 bg-white/10 text-white hover:bg-white/25"
            }`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
