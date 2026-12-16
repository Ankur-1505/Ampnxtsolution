"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Phone,
  ShieldCheck,
  Sparkles,
  Truck,
  Volume2,
  Waves,
  Cpu,
  Radio,
  Star,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

interface AcousticMode {
  id: string;
  label: string;
  shortLabel: string;
  channels: string;
  db: string;
  impedance: string;
  calibration: string;
  activeRig: string;
  dialAngle: number;
  highlightNodes: string[];
  description: string;
}

const ACOUSTIC_MODES: AcousticMode[] = [
  {
    id: "atmos",
    label: "Dolby Atmos Cinema",
    shortLabel: "5.1.2 ATMOS",
    channels: "5.1.2 / 9.2 Ch",
    db: "-18.5 dB",
    impedance: "8 Ω Balanced",
    calibration: "Audyssey XT32",
    activeRig: "Marantz SR7015 + KEF Q-Series",
    dialAngle: 42,
    highlightNodes: ["fl", "fr", "center", "sub", "atmosL", "atmosR"],
    description:
      "3D overhead height imaging calibrated for modern Mumbai living rooms & dedicated theatres.",
  },
  {
    id: "stereo",
    label: "Pure Direct Stereo",
    shortLabel: "2.0 AUDIOPHILE",
    channels: "2.0 High-Current",
    db: "-22.0 dB",
    impedance: "4–8 Ω Direct",
    calibration: "Pure Direct Path",
    activeRig: "NAD C 368 + Floorstanders",
    dialAngle: -20,
    highlightNodes: ["fl", "fr"],
    description:
      "Zero-DSP analog signal path engineered for musical warmth, soundstage depth & vinyl clarity.",
  },
  {
    id: "preowned",
    label: "Pre-Owned Load Bench",
    shortLabel: "BENCH VERIFIED",
    channels: "All-Ch Thermal Test",
    db: "-10.0 dB",
    impedance: "Unopened Internals",
    calibration: "1-Mo Warranty",
    activeRig: "Denon / Marantz / Yamaha Stock",
    dialAngle: 78,
    highlightNodes: ["fl", "fr", "center", "sub", "avr"],
    description:
      "Sustained multi-channel thermal & HDMI load testing before any pre-owned amplifier is listed.",
  },
];

export function SpatialShowroomHero() {
  const [modeIndex, setModeIndex] = useState(0);
  const active = ACOUSTIC_MODES[modeIndex];

  const isNodeActive = (id: string) => active.highlightNodes.includes(id);

  return (
    <section className="relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-20">
      {/* Deep Architectural Blue-Glass Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[640px] -z-10"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% 25%, rgba(56, 189, 248, 0.22) 0%, rgba(29, 78, 216, 0.1) 45%, transparent 78%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Centered Architectural Headline */}
        <div className="text-center max-w-4xl mx-auto mb-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs font-semibold text-slate-800 border border-white/90 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
            <span>
              4.9★ Rated Audio Showroom • Ghatkopar East, Mumbai • Pan-India
              Boxed Delivery
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.65rem] font-extrabold tracking-tight leading-[1.08] text-dual-tone">
            {SITE_CONFIG.corePromise}
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            <strong className="text-slate-900 font-semibold">
              {SITE_CONFIG.brandName}
            </strong>{" "}
            — <em>{SITE_CONFIG.tagline}.</em> Curated flagship AV gear,
            bench-tested pre-owned amplifiers, and custom Dolby Atmos rooms.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              href="/marketplace"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-slate-900 via-blue-800 to-sky-700 hover:brightness-110 text-white text-sm font-semibold shadow-lg shadow-blue-900/25 transition"
            >
              Explore Marketplace
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#consultation"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl glass-panel text-slate-900 hover:text-blue-700 hover:border-sky-300 text-sm font-semibold transition"
            >
              <Sparkles className="w-4 h-4 text-blue-700" />
              Book Live Demo
            </a>
            <a
              href={`tel:${SITE_CONFIG.callNumberHref}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl glass-panel text-slate-700 hover:text-blue-700 text-sm font-semibold transition"
            >
              <Phone className="w-4 h-4 text-blue-700" />
              {SITE_CONFIG.callNumberDisplay}
            </a>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 3-PANEL FUTURISTIC SPATIAL GLASSMORPHISM SHOWROOM STAGE      */}
        {/* Inspired by architectural 3D glass HUD — in AmpNxt Blue Tone */}
        {/* ============================================================ */}
        <div className="relative rounded-[2rem] p-3 sm:p-5 lg:p-6 bg-gradient-to-br from-slate-950 via-[#0a1936] to-[#0c2752] border border-sky-300/30 shadow-[0_32px_90px_-20px_rgba(15,23,42,0.45)] overflow-hidden">
          {/* Luminous Cyan/Blue Floor & Ceiling Ambient Reflections */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-sky-400/20 blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-blue-500/25 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 bottom-0 h-px bg-gradient-to-r from-transparent via-sky-400/70 to-transparent"
          />

          {/* Top Floating HUD Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-3 pb-4 mb-4 border-b border-sky-200/15">
            <div className="flex items-center gap-2.5 text-xs text-sky-200/90 font-medium">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-400/15 border border-sky-300/25 text-sky-300 font-mono text-[11px]">
                <Radio className="w-3.5 h-3.5" />
                SPATIAL AV STAGE
              </span>
              <span className="hidden sm:inline text-slate-300">
                Interactive Acoustic Simulation • Click a mode or rotate the orb
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {ACOUSTIC_MODES.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setModeIndex(idx)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold transition cursor-pointer ${
                    idx === modeIndex
                      ? "bg-sky-500 text-slate-950 shadow-[0_0_20px_rgba(56,189,248,0.55)]"
                      : "bg-white/10 text-sky-100/80 hover:bg-white/15 border border-white/10"
                  }`}
                >
                  {m.shortLabel}
                </button>
              ))}
            </div>
          </div>

          {/* 3-Column Spatial Glass HUD Grid */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* LEFT FLOATING GLASS TELEMETRY PANEL */}
            <div className="lg:col-span-3 rounded-3xl bg-white/[0.07] backdrop-blur-2xl border border-sky-200/20 p-5 flex flex-col justify-between shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-sky-300">
                    System Metrics
                  </span>
                  <span className="flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-sky-400" />
                    <span className="w-2 h-2 rounded-full bg-blue-400/50" />
                  </span>
                </div>

                {/* Circular Glass Metric Rows (matching reference left HUD) */}
                <div className="space-y-3.5">
                  <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-white/[0.05] border border-white/10">
                    <div className="w-10 h-10 rounded-full border border-sky-400/60 bg-sky-500/15 flex items-center justify-center text-sky-300 shrink-0 shadow-[0_0_14px_rgba(56,189,248,0.25)]">
                      <Star className="w-4 h-4 fill-sky-300" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white font-mono">
                        4.9 ★
                      </p>
                      <p className="text-[11px] text-slate-300">
                        Verified Mumbai Rating
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-white/[0.05] border border-white/10">
                    <div className="w-10 h-10 rounded-full border border-sky-400/60 bg-sky-500/15 flex items-center justify-center text-sky-300 shrink-0">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white font-mono">
                        1-MONTH
                      </p>
                      <p className="text-[11px] text-slate-300">
                        Tested Pre-Owned Warranty
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-white/[0.05] border border-white/10">
                    <div className="w-10 h-10 rounded-full border border-sky-400/60 bg-sky-500/15 flex items-center justify-center text-sky-300 shrink-0">
                      <Truck className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white font-mono">
                        PAN-INDIA
                      </p>
                      <p className="text-[11px] text-slate-300">
                        Video-Tested Boxed Courier
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-white/[0.05] border border-white/10">
                    <div className="w-10 h-10 rounded-full border border-sky-400/60 bg-sky-500/15 flex items-center justify-center text-sky-300 shrink-0">
                      <Waves className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white font-mono">
                        {active.channels}
                      </p>
                      <p className="text-[11px] text-slate-300">
                        {active.calibration}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Luminous Bottom Cyan Accent Dock (signature reference detail) */}
              <div className="mt-5 rounded-2xl bg-gradient-to-r from-sky-400/25 via-blue-500/25 to-sky-400/20 border border-sky-300/35 p-3 shadow-[0_8px_24px_rgba(56,189,248,0.22)]">
                <p className="text-[10px] font-mono uppercase tracking-wider text-sky-200">
                  Showroom Base
                </p>
                <p className="text-xs font-semibold text-white mt-0.5">
                  Ghatkopar East • Live Demo Ready
                </p>
              </div>
            </div>

            {/* CENTER 3D ARCHITECTURAL HOME THEATRE ROOM + FLOATING GLASS SOUND ORB */}
            <div className="lg:col-span-6 relative rounded-3xl bg-gradient-to-b from-[#0d2248]/95 via-[#0b1b3a]/95 to-[#071329] border border-sky-300/25 p-5 flex flex-col justify-between overflow-hidden min-h-[360px]">
              {/* Architectural Isometric Listening Room SVG */}
              <svg
                viewBox="0 0 640 380"
                className="w-full h-auto max-h-[340px] mx-auto"
                aria-label="3D Architectural Home Theatre Acoustic Blueprint"
              >
                <defs>
                  <linearGradient id="roomWallBack" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#173a75" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#0b1f44" stopOpacity="0.95" />
                  </linearGradient>
                  <linearGradient id="roomWallLeft" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#1e40af" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#0f254f" stopOpacity="0.9" />
                  </linearGradient>
                  <linearGradient id="roomFloor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#122b57" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#061229" stopOpacity="1" />
                  </linearGradient>
                  <radialGradient id="glassSphere" cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.92" />
                    <stop offset="35%" stopColor="#38BDF8" stopOpacity="0.55" />
                    <stop offset="75%" stopColor="#1D4ED8" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#0F172A" stopOpacity="0.6" />
                  </radialGradient>
                  <linearGradient id="screenGlow" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="50%" stopColor="#1D4ED8" />
                    <stop offset="100%" stopColor="#0C4A6E" />
                  </linearGradient>
                </defs>

                {/* Architectural Room Cutaway Box */}
                {/* Left Wall */}
                <polygon
                  points="82,54 188,92 188,266 82,326"
                  fill="url(#roomWallLeft)"
                  stroke="rgba(125,211,252,0.35)"
                  strokeWidth="1.5"
                />
                {/* Back Wall */}
                <rect
                  x="188"
                  y="92"
                  width="344"
                  height="174"
                  fill="url(#roomWallBack)"
                  stroke="rgba(125,211,252,0.35)"
                  strokeWidth="1.5"
                />
                {/* Ceiling */}
                <polygon
                  points="82,54 558,54 532,92 188,92"
                  fill="rgba(30, 58, 138, 0.45)"
                  stroke="rgba(125,211,252,0.3)"
                  strokeWidth="1.2"
                />
                {/* Floor */}
                <polygon
                  points="82,326 188,266 532,266 592,326"
                  fill="url(#roomFloor)"
                  stroke="rgba(125,211,252,0.3)"
                  strokeWidth="1.5"
                />

                {/* Acoustic Slat Panel Lines on Back Wall */}
                {[212, 224, 236, 484, 496, 508].map((x) => (
                  <line
                    key={x}
                    x1={x}
                    y1="102"
                    x2={x}
                    y2="256"
                    stroke="rgba(186,230,253,0.14)"
                    strokeWidth="2"
                  />
                ))}

                {/* 4K Cinema Display on Back Wall */}
                <rect
                  x="278"
                  y="124"
                  width="164"
                  height="88"
                  rx="6"
                  fill="url(#screenGlow)"
                  stroke="#7DD3FC"
                  strokeWidth="2"
                />
                {/* Mountain / Cinema Graphic Silhouette inside Screen */}
                <path
                  d="M282 208 L322 158 L354 186 L392 146 L438 208 Z"
                  fill="rgba(15, 23, 42, 0.52)"
                />
                <text
                  x="360"
                  y="144"
                  textAnchor="middle"
                  fill="#E0F2FE"
                  fontSize="9"
                  fontWeight="700"
                  letterSpacing="2"
                >
                  AMPNXT CINEMA
                </text>

                {/* Floating Media Console + Flagship AV Receiver */}
                <rect
                  x="266"
                  y="224"
                  width="188"
                  height="28"
                  rx="5"
                  fill="#0F172A"
                  stroke={isNodeActive("avr") ? "#38BDF8" : "rgba(148,163,184,0.4)"}
                  strokeWidth={isNodeActive("avr") ? "2" : "1.2"}
                />
                {/* Center Speaker & AVR Indicators */}
                <rect x="330" y="231" width="60" height="12" rx="3" fill="#1E3A8A" />
                <circle cx="288" cy="238" r="4" fill="#38BDF8" />
                <circle cx="432" cy="238" r="4" fill="#38BDF8" />

                {/* Front Left Tower Speaker */}
                <rect
                  x="220"
                  y="164"
                  width="28"
                  height="96"
                  rx="4"
                  fill="#0B1324"
                  stroke={isNodeActive("fl") ? "#38BDF8" : "rgba(148,163,184,0.45)"}
                  strokeWidth={isNodeActive("fl") ? "2.2" : "1.2"}
                />
                <circle cx="234" cy="186" r="7" fill="rgba(56,189,248,0.28)" stroke="#7DD3FC" strokeWidth="1.2" />
                <circle cx="234" cy="212" r="8" fill="rgba(56,189,248,0.22)" stroke="#7DD3FC" strokeWidth="1.2" />
                <circle cx="234" cy="238" r="8" fill="rgba(56,189,248,0.22)" stroke="#7DD3FC" strokeWidth="1.2" />

                {/* Front Right Tower Speaker */}
                <rect
                  x="472"
                  y="164"
                  width="28"
                  height="96"
                  rx="4"
                  fill="#0B1324"
                  stroke={isNodeActive("fr") ? "#38BDF8" : "rgba(148,163,184,0.45)"}
                  strokeWidth={isNodeActive("fr") ? "2.2" : "1.2"}
                />
                <circle cx="486" cy="186" r="7" fill="rgba(56,189,248,0.28)" stroke="#7DD3FC" strokeWidth="1.2" />
                <circle cx="486" cy="212" r="8" fill="rgba(56,189,248,0.22)" stroke="#7DD3FC" strokeWidth="1.2" />
                <circle cx="486" cy="238" r="8" fill="rgba(56,189,248,0.22)" stroke="#7DD3FC" strokeWidth="1.2" />

                {/* Active Subwoofer */}
                <rect
                  x="512"
                  y="222"
                  width="34"
                  height="42"
                  rx="5"
                  fill="#0B1324"
                  stroke={isNodeActive("sub") ? "#38BDF8" : "rgba(148,163,184,0.4)"}
                  strokeWidth={isNodeActive("sub") ? "2" : "1.2"}
                />
                <circle cx="529" cy="243" r="11" fill="rgba(56,189,248,0.18)" stroke="#38BDF8" strokeWidth="1.2" />

                {/* Recessed Ceiling Dolby Atmos Height Speakers */}
                <ellipse
                  cx="285"
                  cy="74"
                  rx="16"
                  ry="6"
                  fill={isNodeActive("atmosL") ? "rgba(56,189,248,0.45)" : "rgba(148,163,184,0.2)"}
                  stroke={isNodeActive("atmosL") ? "#7DD3FC" : "rgba(148,163,184,0.4)"}
                  strokeWidth="1.5"
                />
                <ellipse
                  cx="435"
                  cy="74"
                  rx="16"
                  ry="6"
                  fill={isNodeActive("atmosR") ? "rgba(56,189,248,0.45)" : "rgba(148,163,184,0.2)"}
                  stroke={isNodeActive("atmosR") ? "#7DD3FC" : "rgba(148,163,184,0.4)"}
                  strokeWidth="1.5"
                />

                {/* Holographic Spatial Circuit Connection Lines (Signature Reference Detail) */}
                <g
                  stroke="#38BDF8"
                  strokeWidth="1.4"
                  fill="none"
                  strokeDasharray="4 3"
                  opacity="0.85"
                >
                  {isNodeActive("atmosL") && (
                    <path d="M285 80 L285 106 L252 132 L212 192" />
                  )}
                  {isNodeActive("atmosR") && (
                    <path d="M435 80 L435 108 L468 134 L486 164" />
                  )}
                  <path d="M234 186 L192 204" />
                  <path d="M486 186 L418 194 L360 224" />
                  {isNodeActive("sub") && (
                    <path d="M454 238 L512 243" />
                  )}
                </g>

                {/* Glowing Acoustic Circuit Nodes */}
                <circle cx="285" cy="106" r="3.5" fill="#7DD3FC" />
                <circle cx="435" cy="108" r="3.5" fill="#7DD3FC" />
                <circle cx="360" cy="224" r="4" fill="#38BDF8" />

                {/* Floating Translucent 3D Glass Acoustic Sphere (Centerpiece) */}
                <g transform="translate(182, 206)">
                  <circle
                    cx="0"
                    cy="0"
                    r="62"
                    fill="rgba(56, 189, 248, 0.1)"
                    stroke="rgba(125, 211, 252, 0.35)"
                    strokeWidth="1.2"
                  />
                  <circle
                    cx="0"
                    cy="0"
                    r="48"
                    fill="url(#glassSphere)"
                    stroke="rgba(224, 242, 254, 0.85)"
                    strokeWidth="1.8"
                  />
                  {/* Specular Glass Highlight Arc */}
                  <path
                    d="M-28 -24 A 38 38 0 0 1 18 -34"
                    fill="none"
                    stroke="rgba(255,255,255,0.85)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  {/* Inner Acoustic Waveform Core */}
                  <path
                    d="M-24 0 H-14 L-8 -15 L0 17 L8 -10 L14 0 H24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              </svg>

              {/* Center Bottom Caption Pill */}
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 rounded-2xl bg-white/[0.06] border border-sky-200/15 backdrop-blur-md">
                <div className="flex items-center gap-2 text-xs text-sky-100">
                  <Cpu className="w-4 h-4 text-sky-400 shrink-0" />
                  <span className="font-semibold">{active.activeRig}</span>
                </div>
                <span className="text-[11px] font-mono text-sky-300">
                  {active.impedance}
                </span>
              </div>
            </div>

            {/* RIGHT FLOATING GLASS SPEC PANEL + LUMINOUS 3D ROTARY ORB */}
            <div className="lg:col-span-3 rounded-3xl bg-white/[0.07] backdrop-blur-2xl border border-sky-200/20 p-5 flex flex-col justify-between shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-sky-300">
                    Active Profile
                  </span>
                  <span className="text-xs font-mono font-bold text-white bg-sky-500/20 border border-sky-400/40 px-2 py-0.5 rounded-md">
                    {active.db}
                  </span>
                </div>

                <h2 className="text-base font-bold text-white leading-snug">
                  {active.label}
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {active.description}
                </p>

                {/* Live Equalizer Bars */}
                <div className="pt-2 flex items-end gap-1.5 h-10">
                  {[62, 86, 74, 94, 80, 90, 68, 84, 76, 88].map((h, i) => {
                    const scaled =
                      modeIndex === 1 && i > 2 && i < 7 ? Math.round(h * 0.45) : h;
                    return (
                      <div
                        key={i}
                        className="flex-1 h-full bg-white/10 rounded-full flex items-end overflow-hidden"
                      >
                        <div
                          style={{ height: `${scaled}%` }}
                          className="w-full bg-gradient-to-t from-blue-600 via-sky-400 to-cyan-200 rounded-full transition-all duration-500"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Luminous 3D Rotary Glass Orb Control (matching bottom-right reference orb in cobalt/cyan) */}
              <div className="mt-5 pt-4 border-t border-white/10 flex flex-col items-center">
                <button
                  type="button"
                  onClick={() =>
                    setModeIndex((prev) => (prev + 1) % ACOUSTIC_MODES.length)
                  }
                  title="Click orb to cycle acoustic room profile"
                  className="relative w-28 h-28 rounded-full flex items-center justify-center cursor-pointer group focus:outline-none"
                >
                  {/* Outer Luminous Halo */}
                  <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-600 via-sky-400 to-cyan-200 opacity-75 blur-[6px] group-hover:opacity-100 transition" />
                  {/* Rotating Precision Ring */}
                  <span
                    style={{ transform: `rotate(${active.dialAngle}deg)` }}
                    className="relative w-24 h-24 rounded-full bg-gradient-to-br from-slate-900 via-[#0d2248] to-blue-950 border-2 border-sky-300/75 shadow-[inset_0_0_24px_rgba(56,189,248,0.45)] flex items-center justify-center transition-transform duration-700 ease-out"
                  >
                    <span className="absolute top-2 w-1.5 h-3.5 rounded-full bg-cyan-300 shadow-[0_0_10px_#67e8f9]" />
                    <Volume2 className="w-6 h-6 text-sky-300 group-hover:scale-110 transition-transform" />
                  </span>
                </button>
                <span className="text-[11px] font-mono text-sky-200/85 mt-2">
                  Tap Orb • Switch Mode
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Authentic High-End Audio Brand Strip */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500 mr-2">
            Flagship Brands:
          </span>
          {SITE_CONFIG.brands.map((brand) => (
            <span
              key={brand}
              className="px-3.5 py-1.5 rounded-xl glass-panel text-xs font-bold tracking-wider text-slate-800"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
