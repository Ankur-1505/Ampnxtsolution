"use client";

import { useState } from "react";
import { Radio, Volume2, ShieldCheck } from "lucide-react";

const PRESETS = [
  {
    label: "Dolby Atmos Cinema",
    mode: "5.1.2 ATMOS",
    db: "-18.5 dB",
    rotation: 38,
    impedance: "8 Ω Balanced",
    channels: [78, 92, 84, 70, 88, 65, 95, 72],
  },
  {
    label: "Pure Direct Stereo",
    mode: "2.0 DIRECT",
    db: "-24.0 dB",
    rotation: -14,
    impedance: "4–8 Ω High-Current",
    channels: [88, 90, 42, 36, 34, 38, 86, 89],
  },
  {
    label: "Pre-Owned Load Test",
    mode: "9.2 BENCH",
    db: "-12.0 dB",
    rotation: 72,
    impedance: "Thermal Verified",
    channels: [94, 94, 92, 93, 95, 91, 94, 93],
  },
];

export function AmpDialShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const preset = PRESETS[activeIdx];

  return (
    <div className="glass-panel rounded-3xl p-6 border border-slate-200/80 bg-white/85 relative overflow-hidden">
      <div className="flex items-center justify-between gap-2 mb-5">
        <div className="flex items-center gap-2">
          <Radio className="w-4 h-4 text-blue-700" />
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            Acoustic Precision Engine
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 rounded-full">
          <ShieldCheck className="w-3.5 h-3.5" />
          Load Tested
        </span>
      </div>

      {/* Interactive Rotary Amplifier Dial */}
      <div className="flex flex-col sm:flex-row items-center gap-6">
        <div className="relative w-40 h-40 shrink-0 flex items-center justify-center">
          {/* Outer Glass Ring */}
          <div className="absolute inset-0 rounded-full border border-slate-200 bg-gradient-to-br from-slate-50 to-blue-50/70 shadow-inner" />
          {/* Precision Tick Marks */}
          <svg
            viewBox="0 0 160 160"
            className="absolute inset-0 w-full h-full"
            aria-hidden="true"
          >
            {Array.from({ length: 24 }).map((_, i) => {
              const angle = (i * 15 - 90) * (Math.PI / 180);
              const x1 = Number((80 + 66 * Math.cos(angle)).toFixed(2));
              const y1 = Number((80 + 66 * Math.sin(angle)).toFixed(2));
              const x2 = Number((80 + 73 * Math.cos(angle)).toFixed(2));
              const y2 = Number((80 + 73 * Math.sin(angle)).toFixed(2));
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={i % 3 === 0 ? "#1d4ed8" : "#cbd5e1"}
                  strokeWidth={i % 3 === 0 ? "2" : "1.2"}
                  strokeLinecap="round"
                />
              );
            })}
          </svg>

          {/* Rotating Brushed Machined Dial */}
          <button
            type="button"
            onClick={() => setActiveIdx((prev) => (prev + 1) % PRESETS.length)}
            title="Click to cycle acoustic calibration preset"
            style={{ transform: `rotate(${preset.rotation}deg)` }}
            className="relative w-26 h-26 rounded-full bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950 shadow-[0_12px_28px_rgba(15,23,42,0.28)] border-2 border-slate-700/80 transition-transform duration-700 ease-out flex items-center justify-center cursor-pointer group"
          >
            {/* Indicator Notch */}
            <span className="absolute top-2.5 w-1.5 h-4 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.85)]" />
            <div className="w-14 h-14 rounded-full bg-slate-900/90 border border-slate-700/70 flex items-center justify-center">
              <Volume2 className="w-5 h-5 text-sky-300 group-hover:scale-110 transition-transform" />
            </div>
          </button>
        </div>

        {/* Live Telemetry Display */}
        <div className="flex-1 w-full space-y-3">
          <div className="rounded-2xl bg-slate-950 text-white p-4 border border-slate-800 shadow-inner">
            <div className="flex items-center justify-between text-[11px] text-sky-300 font-mono mb-1">
              <span>{preset.mode}</span>
              <span>{preset.impedance}</span>
            </div>
            <div className="text-2xl font-bold tracking-tight font-mono">
              {preset.db}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">{preset.label}</div>

            {/* Channel Balance Bars */}
            <div className="mt-3 flex items-end gap-1.5 h-8">
              {preset.channels.map((height, idx) => (
                <div
                  key={idx}
                  className="flex-1 bg-slate-800 rounded-sm h-full flex items-end overflow-hidden"
                >
                  <div
                    style={{ height: `${height}%` }}
                    className="w-full bg-gradient-to-t from-blue-600 to-sky-400 transition-all duration-500 rounded-sm"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Preset Selector Pills */}
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition cursor-pointer ${
                  idx === activeIdx
                    ? "bg-blue-700 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200/80"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
