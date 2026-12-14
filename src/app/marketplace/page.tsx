import type { Metadata } from "next";
import { Suspense } from "react";
import { ShieldCheck, Truck, Sparkles } from "lucide-react";
import { MarketplaceClient } from "@/components/MarketplaceClient";

export const metadata: Metadata = {
  title: "Marketplace — New & Tested Pre-Owned Amplifiers, Speakers & Projectors",
  description:
    "Explore AmpNxt Solutions Marketplace for new and tested pre-owned AV receivers (Marantz, Denon, Yamaha, NAD), soundbars, speakers, and 4K projectors with 1-month tested warranty and Pan-India boxed delivery.",
};

export default function MarketplacePage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header Banner */}
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
            AmpNxt Marketplace
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-dual-tone">
            Curated New &amp; Tested Pre-Owned Audio Equipment
          </h1>
          <p className="text-slate-600 text-base leading-relaxed">
            Every pre-owned amplifier and AV receiver is client-exchanged,
            unopened &amp; un-repaired (unless explicitly disclosed), bench
            load-tested, and backed by a 1-month tested warranty with live demo
            at Ghatkopar East and Pan-India boxed courier delivery.
          </p>

          <div className="flex flex-wrap gap-3 pt-1 text-xs font-semibold text-slate-700">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 border border-slate-200">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              1-Month Tested Warranty
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 border border-slate-200">
              <Sparkles className="w-4 h-4 text-blue-600" />
              Refundable Booking Token
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 border border-slate-200">
              <Truck className="w-4 h-4 text-sky-600" />
              All-India Boxed Courier
            </span>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="glass-panel rounded-3xl p-10 text-center text-sm text-slate-500">
              Loading AmpNxt Marketplace catalog...
            </div>
          }
        >
          <MarketplaceClient />
        </Suspense>
      </div>
    </div>
  );
}
