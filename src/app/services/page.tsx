import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Film,
  MessageCircle,
  Sliders,
  Speaker,
  Wrench,
} from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Services — Premium Audio, Pre-Owned AV, Dolby Atmos & Technical Support",
  description:
    "Explore AmpNxt Solutions' four core pillars: Premium Equipment, Tested Pre-Owned Amplifiers, Custom Dolby Atmos Home Theatre setups, and Repair & Technical Support in Mumbai.",
};

const SERVICE_SECTIONS = [
  {
    id: "premium-equipment",
    icon: Speaker,
    eyebrow: "Pillar 01",
    title: "Premium Equipment & AV Consultation",
    summary:
      "We help audiophiles and families choose authentic AV receivers, stereo amplifiers, speakers, soundbars, and 4K projectors matched accurately to room size and speaker impedance.",
    bullets: [
      "Flagship brands: Marantz, Denon, Yamaha, NAD, Onkyo, Sony, Harman Kardon, KEF, Bose & JBL",
      "Impedance (4/6/8 Ohm) and sensitivity matching so amplifiers run cool and clean",
      "Transparent comparisons — stereo amp vs AVR, soundbar vs discrete 5.1.2",
      "Safe Pan-India boxed courier shipping available nationwide",
    ],
    ctaLabel: "Explore New Equipment",
    ctaHref: "/marketplace?condition=Brand%20New",
  },
  {
    id: "tested-preowned",
    icon: Sliders,
    eyebrow: "Pillar 02",
    title: "Tested Pre-Owned Amplifiers & AV Receivers",
    summary:
      "Client-exchanged high-end audio gear vetted under sustained playback load at our Ghatkopar East bench — giving you flagship acoustics with full condition honesty.",
    bullets: [
      "Seller representation: not repaired, opened, or modified before sale (optional internal Bluetooth kit explicitly disclosed where applicable)",
      "1-month AmpNxt tested warranty on every pre-owned unit",
      "Live listening demo at our Ghatkopar East showroom or video demo for Pan-India buyers",
      "Refundable booking token to lock in verified stock before dispatch",
    ],
    ctaLabel: "Check Pre-Owned Stock",
    ctaHref: "/marketplace?condition=Tested%20Pre-Owned",
  },
  {
    id: "home-theatre",
    icon: Film,
    eyebrow: "Pillar 03",
    title: "Custom Home Theatre & Dolby Atmos Installations",
    summary:
      "Turn your living room or dedicated media room into a reference-grade cinema. We design, wire, install, and calibrate 5.1, 5.1.2, and 7.1.4 Dolby Atmos rooms across Mumbai.",
    bullets: [
      "Acoustic speaker placement, concealed cabling guidance & projector throw calculation",
      "Seamless integration of AVRs, tower/in-ceiling speakers, active subwoofers & 4K screens",
      "Audyssey / YPAO room calibration, dialogue clarity & subwoofer phase alignment",
      "Clean, clutter-free execution across Ghatkopar, Powai, Chembur, Bandra, Thane & Mumbai",
    ],
    ctaLabel: "Book a Site Consultation",
    ctaHref: "/contact",
  },
  {
    id: "repair",
    icon: Wrench,
    eyebrow: "Pillar 04 • Supporting Service",
    title: "Repair & Technical Support",
    summary:
      "Alongside new and pre-owned equipment sales, AmpNxt Solutions provides dedicated technical diagnostics and component-level support for high-value AV receivers and amplifiers.",
    bullets: [
      "Diagnostics for protection mode trips, HDMI board faults, channel drop & subwoofer issues",
      "Transparent estimate shared before any repair work begins",
      "Sustained thermal and multi-channel load testing prior to handover",
      "Handled at our dedicated Ghatkopar East service bench",
    ],
    ctaLabel: "Request Technical Diagnostics",
    ctaHref: "/contact",
  },
];

export default function ServicesPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
            AmpNxt Solutions Services
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-dual-tone">
            Four Pillars of Precision Audio Engineering
          </h1>
          <p className="text-slate-600 text-base leading-relaxed">
            Whether you are building a custom Dolby Atmos cinema, upgrading to a
            tested Marantz or Denon AVR, or maintaining cherished audio gear,
            every recommendation is backed by real engineering experience.
          </p>
        </div>

        <div className="space-y-6">
          {SERVICE_SECTIONS.map((sec) => {
            const Icon = sec.icon;
            const waUrl = buildWhatsAppUrl(
              `Hello ${SITE_CONFIG.brandName}, I would like to enquire about ${sec.title}.`
            );
            return (
              <section
                key={sec.id}
                id={sec.id}
                className="glass-panel rounded-3xl p-6 sm:p-9 bg-white/90 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-5 space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
                    <span className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    {sec.eyebrow}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    {sec.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {sec.summary}
                  </p>
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <Link
                      href={sec.ctaHref}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold transition"
                    >
                      {sec.ctaLabel}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-semibold transition"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp Specialist
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-7 bg-slate-50/90 border border-slate-200/70 rounded-2xl p-5 sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
                    What&apos;s Included
                  </p>
                  <ul className="space-y-3">
                    {sec.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
