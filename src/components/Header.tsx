"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  MessageCircle,
  Sliders,
  Speaker,
  Tv,
  Projector,
} from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import { MARKETPLACE_CATEGORIES } from "@/data/marketplace";
import { AmpNxtLogo } from "@/components/AmpNxtLogo";

const CATEGORY_ICONS = {
  amplifiers: Sliders,
  soundbars: Tv,
  speakers: Speaker,
  projectors: Projector,
};

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [marketplaceOpen, setMarketplaceOpen] = useState(false);

  const quickWhatsAppHref = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.brandName}, I would like to book a live demo / enquire about audio equipment.`
  );

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* Subtle Top Trust Bar */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <p className="font-medium tracking-wide">
            <span className="text-white font-semibold">
              {SITE_CONFIG.brandName}
            </span>{" "}
            <span className="text-slate-400 mx-1.5">•</span>
            {SITE_CONFIG.tagline}
          </p>
          <p className="text-sky-300 font-medium hidden sm:block">
            Ghatkopar East, Mumbai • Pan-India Boxed Delivery • 4.9★ Rated
          </p>
        </div>
      </div>

      {/* Custom Light Glassmorphism Sticky Header */}
      <header className="sticky top-0 z-50 glass-nav">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-18 flex items-center justify-between gap-4 relative">
            {/* Mobile Menu Button (Left on Mobile so Brand Centers Cleanly) */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200/80 bg-white/80 text-slate-800 hover:bg-slate-100 transition"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {/* Brand Logo (Centered on Mobile, Left on Desktop) */}
            <Link
              href="/"
              className="lg:static absolute left-1/2 -translate-x-1/2 lg:translate-x-0 group"
              aria-label="AmpNxt Solutions Home"
            >
              <AmpNxtLogo variant="light" showSubtitle={true} size="md" />
            </Link>

            {/* Desktop Navigation */}
            <nav
              className="hidden lg:flex items-center gap-1"
              aria-label="Primary Navigation"
            >
              <Link
                href="/"
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                  isActive("/")
                    ? "text-blue-700 bg-blue-50/80"
                    : "text-slate-700 hover:text-slate-950 hover:bg-slate-100/70"
                }`}
              >
                Home
              </Link>

              {/* Marketplace Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setMarketplaceOpen(true)}
                onMouseLeave={() => setMarketplaceOpen(false)}
              >
                <Link
                  href="/marketplace"
                  className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                    isActive("/marketplace")
                      ? "text-blue-700 bg-blue-50/80"
                      : "text-slate-700 hover:text-slate-950 hover:bg-slate-100/70"
                  }`}
                >
                  Marketplace
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      marketplaceOpen ? "rotate-180" : ""
                    }`}
                  />
                </Link>

                {marketplaceOpen && (
                  <div className="absolute left-0 top-full pt-2 w-80 z-50">
                    <div className="glass-panel rounded-2xl p-2.5 shadow-xl border border-slate-200/80 bg-white/95">
                      <div className="px-3 py-2 border-b border-slate-100 mb-1">
                        <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                          AmpNxt Marketplace
                        </p>
                        <p className="text-xs text-slate-500">
                          New &amp; tested pre-owned AV gear
                        </p>
                      </div>
                      <div className="space-y-0.5">
                        {MARKETPLACE_CATEGORIES.map((cat) => {
                          const Icon = CATEGORY_ICONS[cat.slug];
                          return (
                            <Link
                              key={cat.slug}
                              href={`/marketplace?category=${cat.slug}`}
                              onClick={() => setMarketplaceOpen(false)}
                              className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-blue-50/70 transition group"
                            >
                              <div className="w-8 h-8 rounded-lg bg-slate-100 text-blue-700 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition">
                                <Icon className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="text-sm font-semibold text-slate-900 group-hover:text-blue-700">
                                  {cat.label}
                                </div>
                                <div className="text-xs text-slate-500 leading-snug">
                                  {cat.description}
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/services"
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                  isActive("/services")
                    ? "text-blue-700 bg-blue-50/80"
                    : "text-slate-700 hover:text-slate-950 hover:bg-slate-100/70"
                }`}
              >
                Services
              </Link>
              <Link
                href="/about"
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                  isActive("/about")
                    ? "text-blue-700 bg-blue-50/80"
                    : "text-slate-700 hover:text-slate-950 hover:bg-slate-100/70"
                }`}
              >
                About Us
              </Link>
              <Link
                href="/blogs"
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                  isActive("/blogs")
                    ? "text-blue-700 bg-blue-50/80"
                    : "text-slate-700 hover:text-slate-950 hover:bg-slate-100/70"
                }`}
              >
                Blogs
              </Link>
              <Link
                href="/contact"
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                  isActive("/contact")
                    ? "text-blue-700 bg-blue-50/80"
                    : "text-slate-700 hover:text-slate-950 hover:bg-slate-100/70"
                }`}
              >
                Contact Us
              </Link>
            </nav>

            {/* Right CTA Cluster */}
            <div className="flex items-center gap-2">
              <a
                href={`tel:${SITE_CONFIG.callNumberHref}`}
                className="hidden xl:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium text-slate-700 border border-slate-200 bg-white/80 hover:border-blue-300 hover:text-blue-700 transition"
              >
                <Phone className="w-4 h-4" />
                {SITE_CONFIG.callNumberDisplay}
              </a>
              <a
                href={quickWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 shadow-sm shadow-blue-700/20 transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="hidden sm:inline">Book Demo</span>
                <span className="sm:hidden">Demo</span>
              </a>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-xl px-4 pt-3 pb-6 space-y-2 shadow-xl">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-blue-50"
            >
              Home
            </Link>
            <div className="px-3.5 py-2 rounded-xl bg-slate-50/80 border border-slate-100">
              <Link
                href="/marketplace"
                onClick={() => setMobileOpen(false)}
                className="block text-sm font-semibold text-blue-700 mb-2"
              >
                Marketplace (All Categories)
              </Link>
              <div className="grid grid-cols-2 gap-1.5">
                {MARKETPLACE_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/marketplace?category=${cat.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-white border border-slate-200/70 hover:border-blue-300"
                  >
                    {cat.label}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/services"
              onClick={() => setMobileOpen(false)}
              className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-blue-50"
            >
              Services
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-blue-50"
            >
              About Us
            </Link>
            <Link
              href="/blogs"
              onClick={() => setMobileOpen(false)}
              className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-blue-50"
            >
              Blogs
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-blue-50"
            >
              Contact Us
            </Link>
          </div>
        )}
      </header>
    </>
  );
}
