"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Film,
  MessageCircle,
  ShieldCheck,
  Sliders,
  Speaker,
  Star,
  Truck,
  Waves,
  Wrench,
} from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import { MARKETPLACE_PRODUCTS } from "@/data/marketplace";
import { RevealSection } from "@/components/MotionPrimitives";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

const COLLECTION_ITEMS = MARKETPLACE_PRODUCTS.filter((p) => p.featured).slice(
  0,
  4
);

const COLLECTION_IMAGES = [
  `${BASE_PATH}/images/showcase/flagship-amp-macro.jpg`,
  `${BASE_PATH}/images/showcase/hero-luxury-living-room.jpg`,
  `${BASE_PATH}/images/showcase/luxury-atmos-cinema.jpg`,
  `${BASE_PATH}/images/showcase/flagship-amp-macro.jpg`,
];

const KPI_SPECS = [
  { icon: Star, value: "4.9 ★", label: "Google Verified" },
  { icon: ShieldCheck, value: "1-Month", label: "Tested Warranty" },
  { icon: Waves, value: "5.1.2 / 9.2", label: "Dolby Atmos" },
  { icon: Sliders, value: "4–8 Ω", label: "Impedance Matched" },
  { icon: Truck, value: "Pan-India", label: "Boxed Courier" },
];

const ENGINEERING_ROWS = [
  {
    index: "01",
    icon: Speaker,
    title: "Premium New Equipment",
    detail:
      "Authorized Marantz, Denon, Yamaha, NAD, KEF, Bose & JBL matched accurately to your room acoustics.",
    href: "/marketplace?condition=Brand%20New",
  },
  {
    index: "02",
    icon: Sliders,
    title: "Bench-Tested Pre-Owned",
    detail:
      "Client-exchanged amplifiers kept unopened & un-repaired, thermal load-tested with 1-month warranty & refundable token.",
    href: "/marketplace?condition=Tested%20Pre-Owned",
  },
  {
    index: "03",
    icon: Film,
    title: "Custom Dolby Atmos Cinema",
    detail:
      "Architectural 5.1.2 & 7.1.4 home theatre wiring, 4K projection, and Audyssey / YPAO room calibration across Mumbai.",
    href: "/services#home-theatre",
  },
  {
    index: "04",
    icon: Wrench,
    title: "Specialist Technical Support",
    detail:
      "Component-level AVR & amplifier diagnostics, transparent upfront estimates, and load-tested handover at Ghatkopar East.",
    href: "/services#repair",
  },
];

const HERO_SLIDES = [
  {
    id: "amp",
    label: "01 · Flagship Amplifier",
    image: `${BASE_PATH}/images/showcase/flagship-amp-macro.jpg`,
    alt: "Flagship brushed-titanium hi-fi AV amplifier on frosted glass",
    caption: "Marantz · Denon · Yamaha · NAD — New & Bench-Tested Pre-Owned",
  },
  {
    id: "room",
    label: "02 · Living Room Hi-Fi",
    image: `${BASE_PATH}/images/showcase/hero-luxury-living-room.jpg`,
    alt: "Sunlit luxury living room with matte-black floorstanding speakers",
    caption: "Architectural Stereo & Living-Room Audio Calibration",
  },
  {
    id: "atmos",
    label: "03 · Dolby Atmos Cinema",
    image: `${BASE_PATH}/images/showcase/luxury-atmos-cinema.jpg`,
    alt: "Modern luxury Dolby Atmos home theatre living room",
    caption: "5.1.2 & 7.1.4 Custom Dolby Atmos Home Theatres in Mumbai",
  },
];

export function DevialetLuxuryHome() {
  const [heroSlide, setHeroSlide] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);

  const totalSlides = COLLECTION_ITEMS.length;
  const prevIdx = (activeSlide - 1 + totalSlides) % totalSlides;
  const nextIdx = (activeSlide + 1) % totalSlides;
  const currentItem = COLLECTION_ITEMS[activeSlide];
  const currentHero = HERO_SLIDES[heroSlide];

  return (
    <div className="bg-white">
      {/* ================================================================= */}
      {/* 1. CLEAN ABOVE-THE-FOLD EDITORIAL SPLIT HERO (NO CUTOFF, NO CLUTTER) */}
      {/* ================================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#ffffff] via-[#f6faff] to-[#ebf3fd] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Crisp Editorial Luxury Typography */}
            <div className="lg:col-span-5 space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-[11px] font-bold uppercase tracking-[0.22em] text-blue-700"
              >
                Ghatkopar East, Mumbai · Pan-India Delivery
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.06] text-slate-950"
              >
                Premium audio.{" "}
                <span className="text-blue-700">Precisely engineered</span> for
                your space.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.14 }}
                className="text-base text-slate-600 leading-relaxed max-w-md"
              >
                Flagship new &amp; bench-tested pre-owned amplifiers, custom
                Dolby Atmos home theatres, and live A/B listening demos.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22 }}
                className="flex flex-wrap items-center gap-3 pt-1"
              >
                <Link
                  href="/marketplace"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-slate-950 hover:bg-blue-700 text-white text-sm font-semibold shadow-lg shadow-slate-950/15 transition"
                >
                  Explore Marketplace
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#consultation"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-slate-300 bg-white/90 hover:border-blue-600 hover:text-blue-700 text-slate-900 text-sm font-semibold transition"
                >
                  Book Live Demo
                </a>
              </motion.div>

              {/* Quiet Inline Trust Strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.32 }}
                className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500"
              >
                <span>
                  <strong className="text-slate-900 font-semibold">4.9 ★</strong>{" "}
                  Google Rated
                </span>
                <span>
                  <strong className="text-slate-900 font-semibold">
                    1-Month
                  </strong>{" "}
                  Tested Warranty
                </span>
                <span>
                  <strong className="text-slate-900 font-semibold">
                    Pan-India
                  </strong>{" "}
                  Boxed Courier
                </span>
              </motion.div>
            </div>

            {/* Right Column: Seamless Full-Bleed Architectural Product Frame */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="lg:col-span-7 space-y-3.5"
            >
              <div className="relative rounded-[2rem] overflow-hidden shadow-[0_32px_80px_-24px_rgba(15,23,42,0.28)] bg-slate-900 aspect-[16/10]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentHero.id}
                    src={currentHero.image}
                    alt={currentHero.alt}
                    initial={{ opacity: 0.3, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.3 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="w-full h-full object-cover object-center"
                  />
                </AnimatePresence>
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
                <p className="absolute bottom-4 left-5 right-5 text-xs font-medium text-white/95 tracking-wide">
                  {currentHero.caption}
                </p>
              </div>

              {/* Clean Minimal 3-Slide Selector Tabs */}
              <div className="grid grid-cols-3 gap-2.5">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setHeroSlide(idx)}
                    className={`py-2.5 px-3 rounded-xl text-[11px] font-semibold tracking-wide transition cursor-pointer text-left border focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      idx === heroSlide
                        ? "bg-slate-950 text-white border-slate-950 shadow-sm"
                        : "bg-white/85 text-slate-600 border-slate-200/90 hover:border-blue-300 hover:text-blue-700"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. PRECISION 5-COLUMN KPI SPEC BAR (REFERENCE B INDUSTRIAL CRAFT) */}
      {/* ================================================================= */}
      <section className="relative z-20 -mt-5 px-4 sm:px-6 lg:px-8">
        <RevealSection className="max-w-6xl mx-auto">
          <div className="rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-[0_18px_45px_-16px_rgba(15,23,42,0.1)] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/75">
            {KPI_SPECS.map((spec) => {
              const Icon = spec.icon;
              return (
                <div
                  key={spec.label}
                  className="px-5 py-5 flex items-center gap-3.5 justify-center sm:justify-start"
                >
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-base font-bold text-slate-950 leading-none">
                      {spec.value}
                    </p>
                    <p className="text-[11px] font-medium text-slate-500 mt-1">
                      {spec.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </RevealSection>
      </section>

      {/* ================================================================= */}
      {/* 3. DEVIALET-STYLE CENTERED ABOUT + 3-COLUMN ARCHITECTURAL GALLERY */}
      {/* ================================================================= */}
      <section className="py-24 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center max-w-xl mx-auto mb-12">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-blue-700 mb-2">
              About AmpNxt
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight">
              Sound in its purest state.
            </h2>
          </RevealSection>

          <RevealSection className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 text-sm sm:text-base text-slate-600 leading-relaxed max-w-4xl mx-auto mb-16">
            <p>
              <strong className="text-slate-900 font-semibold">
                {SITE_CONFIG.brandName}
              </strong>{" "}
              is Mumbai&apos;s specialist studio for flagship audio equipment,
              custom Dolby Atmos home theatres, and transparently tested
              pre-owned amplifiers. Every system is matched to your room volume
              and speaker impedance — never oversold.
            </p>
            <p>
              From our Ghatkopar East listening bench, we host live A/B demos
              and run sustained multi-channel load verification on every
              pre-owned Marantz, Denon, Yamaha, and NAD receiver — backed by a
              1-month warranty and video-verified Pan-India boxed delivery.
            </p>
          </RevealSection>

          {/* 3-Column Art-Gallery Architectural Photography Strip */}
          <RevealSection className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                src: `${BASE_PATH}/images/showcase/hero-luxury-living-room.jpg`,
                caption: "01 · Minimalist Living Room Acoustics",
              },
              {
                src: `${BASE_PATH}/images/showcase/flagship-amp-macro.jpg`,
                caption: "02 · Reference Amplification & Load Testing",
              },
              {
                src: `${BASE_PATH}/images/showcase/luxury-atmos-cinema.jpg`,
                caption: "03 · Architectural Dolby Atmos Cinema",
              },
            ].map((img) => (
              <figure
                key={img.caption}
                className="group rounded-3xl overflow-hidden bg-white border border-slate-200/80 shadow-sm"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.src}
                    alt={img.caption}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <figcaption className="px-4 py-3 text-[11px] font-mono font-medium text-slate-500 tracking-wide">
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </RevealSection>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. DEVIALET COLLECTION CAROUSEL WITH WATCHMAKING 01 — 04 BAR      */}
      {/* ================================================================= */}
      <section className="py-20 sm:py-24 bg-gradient-to-b from-[#f4f8fe] via-[#ffffff] to-[#f4f8fe] border-y border-slate-200/75">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-blue-700 mb-2">
              AmpNxt Collection
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight">
              Curated Stock. Ready to Audition.
            </h2>
          </RevealSection>

          {/* 3-Card Centered Showcase (Left Preview + Center Spotlight + Right Preview) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Side Preview Card */}
            <button
              type="button"
              onClick={() => setActiveSlide(prevIdx)}
              className="hidden lg:flex lg:col-span-3 flex-col text-left rounded-[2rem] p-5 bg-white/65 hover:bg-white border border-slate-200/80 opacity-70 hover:opacity-100 transition cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-500 mb-3">
                <ArrowLeft className="w-3.5 h-3.5" /> Prev
              </span>
              <div className="rounded-2xl overflow-hidden aspect-[4/3] mb-3 bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={COLLECTION_IMAGES[prevIdx]}
                  alt={COLLECTION_ITEMS[prevIdx].name}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                {COLLECTION_ITEMS[prevIdx].brand}
              </p>
              <p className="text-xs font-semibold text-slate-800 line-clamp-1 mt-0.5">
                {COLLECTION_ITEMS[prevIdx].name}
              </p>
            </button>

            {/* Center Spotlight Card */}
            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentItem.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="rounded-[2.25rem] p-6 sm:p-8 bg-white border border-slate-200/90 shadow-[0_28px_70px_-24px_rgba(15,23,42,0.16)]"
                >
                  <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-slate-100 mb-6 relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={COLLECTION_IMAGES[activeSlide]}
                      alt={currentItem.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-bold text-blue-700 border border-blue-100">
                      {currentItem.condition}
                    </span>
                    <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-slate-950/85 text-[11px] font-semibold text-white">
                      {currentItem.status}
                    </span>
                  </div>

                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-blue-700">
                    {currentItem.brand}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-950 mt-1">
                    {currentItem.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
                    {currentItem.shortSpec}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed border-t border-slate-100 pt-3">
                    {currentItem.conditionNote}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-slate-800">
                      {currentItem.warranty}
                    </span>
                    <div className="flex items-center gap-2.5">
                      <a
                        href={buildWhatsAppUrl(
                          `Hello ${SITE_CONFIG.brandName}, I am interested in ${currentItem.name} (${currentItem.condition}). Please share current availability and price.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-slate-950 hover:bg-blue-700 text-white text-xs font-semibold transition"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        Enquire on WhatsApp
                      </a>
                      <Link
                        href="/marketplace"
                        className="inline-flex items-center gap-1 px-4 py-2.5 rounded-full border border-slate-300 hover:border-blue-600 text-xs font-semibold text-slate-800 hover:text-blue-700 transition"
                      >
                        All Stock →
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Side Preview Card */}
            <button
              type="button"
              onClick={() => setActiveSlide(nextIdx)}
              className="hidden lg:flex lg:col-span-3 flex-col text-left rounded-[2rem] p-5 bg-white/65 hover:bg-white border border-slate-200/80 opacity-70 hover:opacity-100 transition cursor-pointer"
            >
              <span className="inline-flex items-center justify-end gap-1.5 text-[11px] font-mono text-slate-500 mb-3">
                Next <ArrowRight className="w-3.5 h-3.5" />
              </span>
              <div className="rounded-2xl overflow-hidden aspect-[4/3] mb-3 bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={COLLECTION_IMAGES[nextIdx]}
                  alt={COLLECTION_ITEMS[nextIdx].name}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                {COLLECTION_ITEMS[nextIdx].brand}
              </p>
              <p className="text-xs font-semibold text-slate-800 line-clamp-1 mt-0.5">
                {COLLECTION_ITEMS[nextIdx].name}
              </p>
            </button>
          </div>

          {/* Devialet Hairline Watchmaking Numeric Progress Indicator (01 ——— 02 03 04) */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setActiveSlide(prevIdx)}
              aria-label="Previous product"
              className="w-9 h-9 rounded-full border border-slate-300 hover:border-blue-700 text-slate-700 hover:text-blue-700 flex items-center justify-center transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 font-mono text-xs">
              {COLLECTION_ITEMS.map((item, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className="flex items-center gap-3 cursor-pointer"
                  >
                    <span
                      className={
                        isActive
                          ? "font-bold text-slate-950"
                          : "text-slate-400 hover:text-slate-700 transition"
                      }
                    >
                      0{idx + 1}
                    </span>
                    {isActive && (
                      <span className="w-12 sm:w-20 h-[1.5px] bg-blue-700 rounded-full" />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setActiveSlide(nextIdx)}
              aria-label="Next product"
              className="w-9 h-9 rounded-full border border-slate-300 hover:border-blue-700 text-slate-700 hover:text-blue-700 flex items-center justify-center transition cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. PRECISION ENGINEERING 2-COLUMN SPLIT (REFERENCE B SPEC LIST)   */}
      {/* ================================================================= */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Precision Framed Studio Hardware Tile */}
            <RevealSection className="lg:col-span-5 space-y-5">
              <div className="relative rounded-[2rem] p-3 bg-white border border-slate-200/90 shadow-sm">
                <div className="rounded-[1.5rem] overflow-hidden aspect-[4/3] bg-slate-100 relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`${BASE_PATH}/images/showcase/luxury-atmos-cinema.jpg`}
                    alt="Precision engineered Dolby Atmos room by AmpNxt Solutions"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-slate-950/85 text-[10px] font-mono text-sky-300 tracking-widest">
                    ACOUSTIC LAB // MUMBAI
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                {[
                  "UNOPENED INTERNALS",
                  "LOAD TESTED",
                  "LIVE DEMO READY",
                ].map((tag) => (
                  <div
                    key={tag}
                    className="py-2.5 px-2 rounded-xl border border-slate-200 bg-white text-[10px] font-mono font-semibold text-slate-700 tracking-wider"
                  >
                    {tag}
                  </div>
                ))}
              </div>
            </RevealSection>

            {/* Right Hairline-Divided Four Pillars Spec Table */}
            <RevealSection className="lg:col-span-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-blue-700 mb-2">
                Our Four Pillars
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight mb-8">
                Precision Engineered Audio &amp; Home Theatre.
              </h2>

              <div className="divide-y divide-slate-200/80 border-y border-slate-200/80">
                {ENGINEERING_ROWS.map((row) => {
                  const Icon = row.icon;
                  return (
                    <Link
                      key={row.index}
                      href={row.href}
                      className="py-5 flex items-start gap-4 sm:gap-5 group hover:bg-blue-50/40 px-3 -mx-3 rounded-2xl transition"
                    >
                      <span className="font-mono text-xs font-bold text-slate-400 pt-1">
                        {row.index}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-slate-100 group-hover:bg-blue-700 text-slate-800 group-hover:text-white flex items-center justify-center shrink-0 transition">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-base font-bold text-slate-950 group-hover:text-blue-700 transition">
                          {row.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                          {row.detail}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-700 group-hover:translate-x-1 transition shrink-0 mt-1" />
                    </Link>
                  );
                })}
              </div>
            </RevealSection>
          </div>
        </div>
      </section>
    </div>
  );
}
