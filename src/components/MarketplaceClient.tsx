"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  MessageCircle,
  Search,
  ShieldCheck,
  Truck,
  Sparkles,
} from "lucide-react";
import {
  MARKETPLACE_CATEGORIES,
  MARKETPLACE_PRODUCTS,
  type ProductCategory,
  type ProductCondition,
} from "@/data/marketplace";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";

export function MarketplaceClient() {
  const searchParams = useSearchParams();
  const initialCategory =
    (searchParams.get("category") as ProductCategory | null) || "all";
  const initialCondition =
    (searchParams.get("condition") as ProductCondition | null) || "all";

  const [category, setCategory] = useState<ProductCategory | "all">(
    initialCategory
  );
  const [condition, setCondition] = useState<ProductCondition | "all">(
    initialCondition
  );
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return MARKETPLACE_PRODUCTS.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (condition !== "all" && item.condition !== condition) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = `${item.name} ${item.brand} ${item.shortSpec} ${item.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [category, condition, query]);

  return (
    <div className="space-y-8">
      {/* Filter Bar */}
      <div className="glass-panel rounded-3xl p-4 sm:p-5 bg-white/90 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategory("all")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                category === "all"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200/80"
              }`}
            >
              All Equipment ({MARKETPLACE_PRODUCTS.length})
            </button>
            {MARKETPLACE_CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setCategory(cat.slug)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  category === cat.slug
                    ? "bg-blue-700 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Marantz, Denon, 5.1.2..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            />
          </div>
        </div>

        {/* Condition Filter Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 mr-1">
              Condition:
            </span>
            {(["all", "Tested Pre-Owned", "Brand New"] as const).map((cond) => (
              <button
                key={cond}
                type="button"
                onClick={() => setCondition(cond)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  condition === cond
                    ? "bg-blue-50 text-blue-700 border border-blue-200"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"
                }`}
              >
                {cond === "all" ? "All Conditions" : cond}
              </button>
            ))}
          </div>

          <p className="text-xs text-slate-500">
            Showing <strong className="text-slate-900">{filtered.length}</strong>{" "}
            curated {filtered.length === 1 ? "listing" : "listings"}
          </p>
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="glass-panel rounded-3xl p-10 text-center bg-white/90">
          <p className="text-base font-bold text-slate-900">
            No matching listings right now
          </p>
          <p className="text-sm text-slate-600 mt-1 max-w-md mx-auto">
            Our in-house pre-owned and new stock updates daily. Message us on
            WhatsApp with the exact brand or model you are looking for.
          </p>
          <a
            href={buildWhatsAppUrl(
              `Hello ${SITE_CONFIG.brandName}, I am looking for a specific audio model (${query || category}). Do you have stock available?`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition"
          >
            <MessageCircle className="w-4 h-4" />
            Ask About Incoming Stock
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => {
            const isSold = item.status === "Sold";
            const waUrl = buildWhatsAppUrl(
              isSold
                ? `Hello ${SITE_CONFIG.brandName}, I saw ${item.name} is sold. Please notify me when a similar unit arrives.`
                : `Hello ${SITE_CONFIG.brandName}, I am interested in ${item.name} (${item.condition}). Please share current price, live demo slot, or Pan-India shipping details.`
            );

            return (
              <article
                key={item.id}
                className={`glass-card rounded-3xl p-6 bg-white/95 flex flex-col justify-between ${
                  isSold ? "opacity-80" : ""
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                        item.condition === "Tested Pre-Owned"
                          ? "bg-blue-50 text-blue-700 border border-blue-100"
                          : "bg-slate-900 text-white"
                      }`}
                    >
                      {item.condition}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                        isSold
                          ? "bg-slate-200 text-slate-600"
                          : item.status === "Live Demo Ready"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200/70"
                          : "bg-sky-50 text-sky-700 border border-sky-200/70"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                    {item.brand} • {item.category}
                  </p>
                  <h2 className="text-lg font-bold text-slate-900 mt-1 mb-1.5 leading-snug">
                    {item.name}
                  </h2>
                  <p className="text-xs font-medium text-blue-700 mb-4">
                    {item.shortSpec}
                  </p>

                  <ul className="space-y-1.5 mb-4">
                    {item.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-start gap-2 text-xs text-slate-700"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="rounded-2xl bg-slate-50 border border-slate-100 p-3 text-xs text-slate-600 leading-relaxed mb-4">
                    <strong className="text-slate-800">Condition Note: </strong>
                    {item.conditionNote}
                  </div>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-100">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      {item.warranty}
                    </span>
                    {item.panIndiaDelivery && (
                      <span className="inline-flex items-center gap-1">
                        <Truck className="w-3.5 h-3.5 text-blue-600" />
                        Pan-India Courier
                      </span>
                    )}
                    {item.demoAvailable && (
                      <span className="inline-flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                        Demo Ready
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <span className="text-xs font-bold text-slate-900">
                      {item.priceLabel}
                    </span>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition ${
                        isSold
                          ? "bg-slate-200 hover:bg-slate-300 text-slate-800"
                          : "bg-emerald-600 hover:bg-emerald-700 text-white"
                      }`}
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      {isSold ? "Request Similar" : "WhatsApp Enquiry"}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
