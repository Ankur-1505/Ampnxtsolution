"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Headphones,
  Heart,
  MapPin,
  Search,
  ShieldCheck,
  Sliders,
  Sparkles,
  Speaker,
  Star,
  Truck,
  Tv,
  Waves,
} from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import { MARKETPLACE_PRODUCTS } from "@/data/marketplace";
import { RevealSection } from "@/components/MotionPrimitives";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

const VALUE_CARDS = [
  {
    icon: ShieldCheck,
    title: "Tested Pre-Owned",
    desc: "Unopened, un-repaired & load-tested on our Mumbai bench.",
  },
  {
    icon: Sparkles,
    title: "1-Month Warranty",
    desc: "Protected with AmpNxt testing assurance & refundable token.",
  },
  {
    icon: Headphones,
    title: "Live A/B Demos",
    desc: "Audition Marantz, Denon & Yamaha at Ghatkopar East.",
  },
  {
    icon: Truck,
    title: "Pan-India Delivery",
    desc: "Video-verified playback test before boxed courier dispatch.",
  },
];

const FEATURED_EQUIPMENT = [
  {
    product: MARKETPLACE_PRODUCTS[0],
    badge: "Live Demo Ready",
    image: `${BASE_PATH}/images/showcase/flagship-amp-macro.jpg`,
    specs: ["9.2 Ch", "125W/ch", "8K Atmos"],
  },
  {
    product: MARKETPLACE_PRODUCTS[1],
    badge: "Tested Pre-Owned",
    image: `${BASE_PATH}/images/showcase/hero-luxury-living-room.jpg`,
    specs: ["5.1 Ch", "80W/ch", "1-Mo Warranty"],
  },
  {
    product: MARKETPLACE_PRODUCTS[2],
    badge: "Brand New",
    image: `${BASE_PATH}/images/showcase/luxury-atmos-cinema.jpg`,
    specs: ["7.2 Ch", "100W/ch", "Dolby Atmos"],
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: Search,
    title: "Share Your Space",
    desc: "Tell us your room size, existing speakers, or preferred AVR brand for tailored matching.",
  },
  {
    step: "02",
    icon: Speaker,
    title: "Live or Video Demo",
    desc: "Audition in person at Ghatkopar East or receive a live video load test before booking.",
  },
  {
    step: "03",
    icon: Truck,
    title: "Setup or Boxed Delivery",
    desc: "Enjoy clean Mumbai installation & calibration, or secure Pan-India boxed courier.",
  },
];

const REVIEWS = [
  {
    initials: "RS",
    name: "Rahul Sharma",
    role: "Marantz Amplifier Buyer • Mumbai",
    quote:
      "Genuine expertise in amplifiers and high-end audio gear. Got honest advice, a proper live demo, and dependable support for my Marantz setup.",
  },
  {
    initials: "PM",
    name: "Prashant Mehta",
    role: "Home Theatre Client • Powai",
    quote:
      "Polite specialists and clean Dolby Atmos installation for our living room. Clear recommendations without pushing unnecessary upgrades.",
  },
  {
    initials: "AK",
    name: "Amit Kulkarni",
    role: "Pre-Owned AVR Buyer • Pune",
    quote:
      "Transparent condition, real load testing video before dispatch, and rock-solid boxed delivery. Best destination for serious audio upgrades.",
  },
];

export function NestoriaInspiredHome({
  hideHero = false,
}: {
  hideHero?: boolean;
}) {
  const router = useRouter();
  const [category, setCategory] = useState("all");
  const [condition, setCondition] = useState("all");
  const [locationMode, setLocationMode] = useState("Mumbai Showroom Demo");
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (category !== "all") params.set("category", category);
    if (condition !== "all") params.set("condition", condition);
    const qs = params.toString();
    router.push(qs ? `/marketplace?${qs}` : "/marketplace");
  };

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-[#f3f7fd] py-4 sm:py-6">
      {/* Centered White Rounded Main Shell (matching Pinterest outer frame) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-16">
        {/* =============================================================== */}
        {/* 1. HERO SECTION — ROUNDED ARCHITECTURAL BANNER + PILL SEARCH    */}
        {/* =============================================================== */}
        {!hideHero && (
          <section className="relative rounded-[24px] overflow-hidden shadow-[0_24px_60px_-20px_rgba(15,23,42,0.18)] border border-white bg-white min-h-[540px] sm:min-h-[580px] flex flex-col justify-between">
          {/* Full-Bleed Bright Architectural Listening Room Photo */}
          <div className="absolute inset-0 z-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${BASE_PATH}/images/showcase/hero-luxury-living-room.jpg`}
              alt="Sunlit luxury hi-fi living room engineered by AmpNxt Solutions"
              className="w-full h-full object-cover object-center"
            />
            {/* Soft White-Ice Wash on Left Half for Crisp Dark Typography */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#f8fbff]/95 via-[#f8fbff]/80 to-[#f8fbff]/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/25 via-transparent to-white/25" />
          </div>

          {/* Top Bar Inside Hero: Left Eyebrow Pill + Right Social Proof Pill */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-6 sm:px-10 pt-6 sm:pt-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-white shadow-sm text-xs font-semibold text-slate-700">
              <Waves className="w-3.5 h-3.5 text-blue-700" />
              <span>Listen • Audition • Upgrade</span>
            </div>

            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-white shadow-md">
              <div className="flex -space-x-2">
                {["AM", "RK", "SP"].map((init, i) => (
                  <span
                    key={init}
                    className={`w-7 h-7 rounded-full border-2 border-white text-[10px] font-bold flex items-center justify-center text-white ${
                      i === 0
                        ? "bg-blue-700"
                        : i === 1
                        ? "bg-slate-800"
                        : "bg-sky-600"
                    }`}
                  >
                    {init}
                  </span>
                ))}
              </div>
              <div className="leading-tight">
                <p className="text-xs font-bold text-slate-900">
                  Rated 4.9★ on Google
                </p>
                <p className="text-[10px] text-slate-500">
                  Mumbai &amp; Pan-India Buyers
                </p>
              </div>
            </div>
          </div>

          {/* Center-Left Display Headline with Signature Curved Underline */}
          <div className="relative z-10 px-6 sm:px-10 py-8 sm:py-10 max-w-2xl">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.1] text-slate-950"
            >
              Discover Audio
              <br />
              That Feels Like{" "}
              <span className="relative inline-block text-blue-700">
                Cinema
                {/* Signature Curved Hand-Drawn Cobalt Underline SVG */}
                <svg
                  viewBox="0 0 180 14"
                  fill="none"
                  className="absolute -bottom-2 left-0 w-full h-3.5"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10.5C45 3 128 2 177 9.5"
                    stroke="#2563EB"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg"
            >
              Explore flagship new &amp; bench-tested pre-owned amplifiers,
              Dolby Atmos home theatres, and live listening demos in Ghatkopar
              East, Mumbai.
            </motion.p>
          </div>

          {/* Bottom-Centered Floating Frosted-Glass Pill Filter Bar */}
          <div className="relative z-10 px-4 sm:px-10 pb-6 sm:pb-8">
            <form
              onSubmit={handleSearch}
              className="max-w-4xl mx-auto p-1.5 rounded-3xl sm:rounded-full bg-white/45 backdrop-blur-xl border border-white/80 shadow-[0_18px_40px_-14px_rgba(15,23,42,0.22)]"
            >
              <div className="bg-white rounded-2xl sm:rounded-full p-2 sm:pl-4 sm:pr-2 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-0 items-center">
                {/* Segment 1: Equipment Category */}
                <div className="sm:col-span-4 flex items-center gap-3 px-2 py-1.5 sm:border-r border-slate-200">
                  <span className="w-9 h-9 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                    <Sliders className="w-4 h-4" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <label
                      htmlFor="hero-category"
                      className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400"
                    >
                      Equipment
                    </label>
                    <div className="relative flex items-center">
                      <select
                        id="hero-category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full appearance-none [-webkit-appearance:none] [-moz-appearance:none] bg-transparent text-xs sm:text-sm font-bold text-slate-900 pr-5 truncate focus:outline-none cursor-pointer"
                      >
                        <option value="all">All Audio Gear</option>
                        <option value="amplifiers">Amplifiers &amp; AVRs</option>
                        <option value="soundbars">Dolby Atmos Soundbars</option>
                        <option value="speakers">Speakers &amp; Subs</option>
                        <option value="projectors">4K Projectors</option>
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400 pointer-events-none absolute right-0" />
                    </div>
                  </div>
                </div>

                {/* Segment 2: Condition */}
                <div className="sm:col-span-3 flex items-center gap-3 px-2 sm:px-3.5 py-1.5 sm:border-r border-slate-200">
                  <span className="w-9 h-9 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <label
                      htmlFor="hero-condition"
                      className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400"
                    >
                      Condition
                    </label>
                    <div className="relative flex items-center">
                      <select
                        id="hero-condition"
                        value={condition}
                        onChange={(e) => setCondition(e.target.value)}
                        className="w-full appearance-none [-webkit-appearance:none] [-moz-appearance:none] bg-transparent text-xs sm:text-sm font-bold text-slate-900 pr-5 truncate focus:outline-none cursor-pointer"
                      >
                        <option value="all">All Conditions</option>
                        <option value="Tested Pre-Owned">
                          Tested Pre-Owned
                        </option>
                        <option value="Brand New">Brand New</option>
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400 pointer-events-none absolute right-0" />
                    </div>
                  </div>
                </div>

                {/* Segment 3: Delivery / Demo */}
                <div className="sm:col-span-3 flex items-center gap-3 px-2 sm:px-3.5 py-1.5">
                  <span className="w-9 h-9 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <label
                      htmlFor="hero-mode"
                      className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400"
                    >
                      Delivery
                    </label>
                    <div className="relative flex items-center">
                      <select
                        id="hero-mode"
                        value={locationMode}
                        onChange={(e) => setLocationMode(e.target.value)}
                        className="w-full appearance-none [-webkit-appearance:none] [-moz-appearance:none] bg-transparent text-xs sm:text-sm font-bold text-slate-900 pr-5 truncate focus:outline-none cursor-pointer"
                      >
                        <option value="Mumbai Showroom Demo">
                          Mumbai Demo
                        </option>
                        <option value="Pan-India Boxed Courier">
                          Pan-India Boxed
                        </option>
                        <option value="Dolby Atmos Setup">
                          Home Theatre
                        </option>
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400 pointer-events-none absolute right-0" />
                    </div>
                  </div>
                </div>

                {/* Right End: Solid Cobalt Gradient Search Pill Button */}
                <div className="sm:col-span-2 flex justify-end">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl sm:rounded-full bg-gradient-to-r from-blue-700 to-blue-600 hover:from-blue-800 hover:to-blue-700 text-white text-xs sm:text-sm font-semibold shadow-md shadow-blue-700/25 transition cursor-pointer"
                  >
                    <Search className="w-4 h-4" />
                    Search
                  </button>
                </div>
              </div>
            </form>
          </div>
          </section>
        )}

        {/* =============================================================== */}
        {/* 2. FOUR-COLUMN HORIZONTAL VALUE / TRUST CARDS                   */}
        {/* =============================================================== */}
        <RevealSection className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {VALUE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-2xl bg-white border border-[#e6edf7] p-5 flex items-start gap-4 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.08)] hover:border-blue-300 transition"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-sky-100/80 border border-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-950">
                    {card.title}
                  </h2>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </RevealSection>

        {/* =============================================================== */}
        {/* 3. "WHY CHOOSE AMPNXT" 2-COLUMN EDITORIAL FEATURE SPLIT         */}
        {/* =============================================================== */}
        <RevealSection className="rounded-3xl bg-white border border-[#e6edf7] p-6 sm:p-10 shadow-[0_12px_36px_-18px_rgba(15,23,42,0.08)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                Why Choose AmpNxt
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight leading-tight">
                More Than Just
                <br />
                Audio Equipment
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Whether you&apos;re auditioning a tested pre-owned Marantz
                receiver or planning a custom 5.1.2 Dolby Atmos room, we deliver
                honest acoustic engineering without guesswork.
              </p>

              <ul className="space-y-3 pt-1">
                {[
                  "Unopened, un-repaired & thermally load-tested pre-owned gear",
                  "Accurate 4, 6 & 8 Ohm speaker-to-amplifier impedance matching",
                  "Live A/B demos at our Ghatkopar East, Mumbai listening bench",
                  "1-month tested warranty, refundable token & Pan-India courier",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm font-medium text-slate-700"
                  >
                    <span className="w-5 h-5 rounded-full bg-blue-700 text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0f172a] hover:bg-blue-700 text-white text-sm font-semibold transition shadow-sm"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl overflow-hidden shadow-[0_20px_50px_-20px_rgba(15,23,42,0.22)] aspect-[16/10] bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${BASE_PATH}/images/showcase/flagship-amp-macro.jpg`}
                  alt="Flagship reference amplifier bench-verified at AmpNxt Solutions"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </RevealSection>

        {/* =============================================================== */}
        {/* 4. FEATURED 3-COLUMN EQUIPMENT SHOWCASE GRID                    */}
        {/* =============================================================== */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                Featured Equipment
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Actual in-house new &amp; bench-tested pre-owned AV stock.
              </p>
            </div>
            <Link
              href="/marketplace"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition"
            >
              View All Equipment
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURED_EQUIPMENT.map(({ product, badge, image, specs }) => {
              const isSaved = savedIds.includes(product.id);
              const waHref = buildWhatsAppUrl(
                `Hello ${SITE_CONFIG.brandName}, I'd like details and availability for ${product.name} (${product.condition}).`
              );
              return (
                <article
                  key={product.id}
                  className="rounded-2xl bg-white border border-[#e6edf7] p-4 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.08)] hover:border-blue-300 transition flex flex-col justify-between"
                >
                  <div>
                    {/* Media with Top-Left Pill Badge + Top-Right Heart Button */}
                    <div className="relative rounded-xl overflow-hidden aspect-[16/10] bg-slate-100 mb-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={image}
                        alt={product.name}
                        loading="lazy"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/92 backdrop-blur-md text-[11px] font-bold text-blue-700 shadow-sm">
                        {badge}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleSave(product.id)}
                        aria-label={`Save ${product.name}`}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/92 backdrop-blur-md flex items-center justify-center shadow-sm hover:scale-105 transition cursor-pointer"
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            isSaved
                              ? "fill-blue-700 text-blue-700"
                              : "text-slate-600"
                          }`}
                        />
                      </button>
                    </div>

                    <h3 className="text-base font-bold text-slate-950 leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      Ghatkopar East, Mumbai • Pan-India Delivery
                    </p>

                    {/* 3-Item Horizontal Spec Row */}
                    <div className="mt-4 py-3 border-y border-slate-100 flex items-center justify-between text-xs font-medium text-slate-600">
                      <span className="inline-flex items-center gap-1">
                        <Speaker className="w-3.5 h-3.5 text-blue-600" />
                        {specs[0]}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Sliders className="w-3.5 h-3.5 text-blue-600" />
                        {specs[1]}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Tv className="w-3.5 h-3.5 text-blue-600" />
                        {specs[2]}
                      </span>
                    </div>
                  </div>

                  {/* Card Footer: Price/Status + Dark-Cobalt View Details Button */}
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold text-slate-950">
                        {product.priceLabel}
                      </p>
                      <p className="text-[10px] text-slate-500">
                        {product.condition}
                      </p>
                    </div>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-[#0f172a] hover:bg-blue-700 text-white text-xs font-semibold transition"
                    >
                      View Details
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* =============================================================== */}
        {/* 5. "HOW IT WORKS" 3-STEP FLOW WITH DASHED ARROW CONNECTORS      */}
        {/* =============================================================== */}
        <RevealSection className="space-y-8 py-4">
          <div className="text-center max-w-xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700 mb-2">
              How It Works
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
              Upgrade Your Audio in 3 Easy Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative">
            {HOW_IT_WORKS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="relative flex items-stretch">
                  <div className="w-full rounded-2xl bg-white border border-[#e6edf7] p-6 flex items-start gap-4 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.07)]">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 to-sky-500 text-white flex items-center justify-center shrink-0 shadow-[0_10px_24px_-6px_rgba(37,99,235,0.5)]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-mono font-bold text-blue-700">
                        {item.step}
                      </span>
                      <h3 className="text-base font-bold text-slate-950 mt-0.5">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  {/* Dashed Connector Arrow between Cards on Desktop */}
                  {idx < 2 && (
                    <div
                      aria-hidden="true"
                      className="hidden lg:flex items-center justify-center w-6 shrink-0 -mx-3 z-10 text-blue-500"
                    >
                      <span className="w-full border-t-2 border-dashed border-blue-300 relative">
                        <span className="absolute -right-1 -top-[5px] text-[10px] leading-none">
                          ▸
                        </span>
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </RevealSection>

        {/* =============================================================== */}
        {/* 6. TESTIMONIALS ("WHAT OUR CLIENTS SAY")                        */}
        {/* =============================================================== */}
        <RevealSection className="space-y-8">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {REVIEWS.map((r) => (
              <blockquote
                key={r.name}
                className="rounded-2xl bg-white border border-[#e6edf7] p-6 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.07)] space-y-4"
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-700 to-sky-500 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    {r.initials}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-950">{r.name}</p>
                    <div className="flex items-center gap-0.5 text-blue-600 mt-0.5">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} className="w-3.5 h-3.5 fill-blue-600" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  &ldquo;{r.quote}&rdquo;
                </p>
                <footer className="text-[11px] font-medium text-slate-400">
                  {r.role}
                </footer>
              </blockquote>
            ))}
          </div>
        </RevealSection>

        {/* =============================================================== */}
        {/* 7. CLOSING FULL-WIDTH DARK NAVY/COBALT CTA BANNER               */}
        {/* =============================================================== */}
        <RevealSection>
          <div className="relative rounded-2xl overflow-hidden shadow-[0_24px_54px_-18px_rgba(15,23,42,0.35)]">
            {/* Subtle Twilight Home Theatre Background */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${BASE_PATH}/images/showcase/luxury-atmos-cinema.jpg`}
              alt="Luxury Dolby Atmos cinema room"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a1535]/95 via-[#10265c]/90 to-[#1d4ed8]/80" />

            <div className="relative z-10 px-6 sm:px-10 py-10 sm:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start sm:items-center gap-4">
                <span className="w-12 h-12 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-sky-300 flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </span>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    Ready to Upgrade Your Audio Experience?
                  </h2>
                  <p className="text-xs sm:text-sm text-sky-100/85 mt-1 max-w-xl">
                    Book a live listening demo at Ghatkopar East, Mumbai or
                    request Pan-India boxed delivery with AmpNxt Solutions.
                  </p>
                </div>
              </div>

              <a
                href="#consultation"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-sky-50 text-[#0f172a] text-sm font-bold shadow-lg transition shrink-0"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </RevealSection>
      </div>
    </div>
  );
}
