import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us — Premium Audio & Home Theatre Specialists in Mumbai",
  description:
    "Learn about AmpNxt Solutions in Ghatkopar East, Mumbai — our acoustic testing bench, transparent pre-owned amplifier standards, and Pan-India boxed delivery commitment.",
};

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Intro */}
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
            About AmpNxt Solutions
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-dual-tone">
            {SITE_CONFIG.corePromise}
          </h1>
          <p className="text-slate-600 text-base leading-relaxed">
            <strong className="text-slate-900">{SITE_CONFIG.brandName}</strong>{" "}
            was built around a simple conviction: buying high-end audio,
            upgrading to a tested pre-owned amplifier, or commissioning a Dolby
            Atmos home theatre should be transparent, verifiable, and tailored
            to your actual room — never driven by hype or hidden condition
            surprises.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel rounded-3xl p-6 bg-white/90 space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Honest Pre-Owned Standards
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Our pre-owned inventory comes from client exchanges and upgrades.
              Every unit is bench load-tested, clearly represented as unopened
              and un-repaired (with any optional Bluetooth kit disclosed), and
              protected by a 1-month tested warranty.
            </p>
          </div>

          <div className="glass-panel rounded-3xl p-6 bg-white/90 space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Dedicated Ghatkopar East Base
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Operating from our 300 sq. ft. showroom and technical bench at
              Pant Nagar, Ghatkopar East, Mumbai, we host live A/B listening
              demos and rigorous multi-channel verification before handover.
            </p>
          </div>

          <div className="glass-panel rounded-3xl p-6 bg-white/90 space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Truck className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Pan-India Boxed Delivery
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Audio enthusiasts across India order from AmpNxt with confidence.
              We share live playback video tests, accept refundable booking
              tokens, and pack every amplifier securely for courier dispatch.
            </p>
          </div>
        </div>

        {/* Showroom & Principles Card */}
        <div className="glass-panel rounded-3xl p-7 sm:p-10 bg-white/90 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Why Audio Enthusiasts Trust AmpNxt Solutions
            </h2>
            <ul className="space-y-3">
              {[
                "Actual in-house inventory — no drop-shipped mystery units",
                "Engineering-first matching of amplifier power, speaker impedance & room acoustics",
                "4.9★ Google customer rating backed by repeat Mumbai & Pan-India buyers",
                "End-to-end lifecycle support: new sales, tested upgrades, Dolby Atmos installation & technical care",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-3">
              <Link
                href="/marketplace"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition"
              >
                Explore Marketplace
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-sm font-semibold transition"
              >
                Book a Live Demo
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-slate-900 text-white p-6 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-sky-400">
              Showroom &amp; Service Centre
            </p>
            <p className="text-lg font-bold">{SITE_CONFIG.brandName}</p>
            <p className="text-sm text-slate-300 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <span>{SITE_CONFIG.address.full}</span>
            </p>
            <p className="text-xs text-slate-400">
              {SITE_CONFIG.hours.weekdays}
              <br />
              {SITE_CONFIG.hours.sunday}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
