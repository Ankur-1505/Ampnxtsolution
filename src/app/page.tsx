import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sliders,
  Sparkles,
  Speaker,
  Star,
  Truck,
  Wrench,
  Film,
} from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import { MARKETPLACE_PRODUCTS } from "@/data/marketplace";
import { BLOG_POSTS } from "@/data/blogs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { AmpDialShowcase } from "@/components/AmpDialShowcase";
import { InstagramFeed } from "@/components/InstagramFeed";

const PILLARS = [
  {
    icon: Speaker,
    title: "Premium Equipment",
    tag: "Curated New",
    featured: false,
    description:
      "Authentic AV receivers, stereo amplifiers, soundbars, speakers, and 4K projectors curated for discerning listeners.",
    points: [
      "Marantz, Denon, Yamaha, NAD & flagship AV gear",
      "Speaker & amplifier impedance matching",
      "Honest room-based consultation without upselling",
      "Pan-India boxed courier delivery available",
    ],
    cta: "Explore Marketplace",
    href: "/marketplace",
  },
  {
    icon: Sliders,
    title: "Tested Pre-Owned",
    tag: "Live Demo Ready",
    featured: true,
    description:
      "Client-exchanged amplifiers and AV receivers, bench-tested under real playback load with complete condition transparency.",
    points: [
      "Unopened, un-repaired & unmodified representation",
      "1-month tested warranty & refundable booking token",
      "Live listening demo at Ghatkopar East, Mumbai",
      "Video demo before Pan-India boxed dispatch",
    ],
    cta: "Check Pre-Owned Stock",
    href: "/marketplace?condition=Tested%20Pre-Owned",
  },
  {
    icon: Film,
    title: "Custom Home Theatre",
    tag: "Dolby Atmos",
    featured: false,
    description:
      "Immersive 5.1.2 / 7.1.4 Dolby Atmos setups and architectural living-room AV integration engineered for your space.",
    points: [
      "Dolby Atmos speaker placement & wiring plan",
      "Projector, motorized screen & AVR integration",
      "Audyssey / YPAO room calibration & bass tuning",
      "Clean, minimal installation across Mumbai",
    ],
    cta: "Plan Your Theatre",
    href: "/services#home-theatre",
  },
  {
    icon: Wrench,
    title: "Repair & Technical Support",
    tag: "Supporting Service",
    featured: false,
    description:
      "Dedicated supporting diagnostics and technical care for high-value AV receivers, amplifiers, and home theatre systems.",
    points: [
      "Component-level AVR & amplifier diagnostics",
      "Home theatre & subwoofer fault troubleshooting",
      "Clear estimate before any repair work begins",
      "Load-tested handover at our service bench",
    ],
    cta: "Request Technical Support",
    href: "/services#repair",
  },
];

const FAQS = [
  {
    q: "What warranty and terms come with tested pre-owned amplifiers?",
    a: "Every pre-owned unit is sourced from client exchanges, thoroughly load-tested before sale, and backed by a 1-month tested warranty. Units are not repaired, opened, or modified before sale (except optional imported internal Bluetooth kits where explicitly disclosed, such as on the Denon AVR-X1000). A refundable booking token and live demo are available.",
  },
  {
    q: "Do you ship amplifiers and AV equipment outside Mumbai?",
    a: "Yes. We offer safe Pan-India boxed courier delivery (shipping charges applicable) from our Ghatkopar East, Mumbai base. Before dispatch, we share a live video playback test of your exact unit.",
  },
  {
    q: "Can you design and install a custom Dolby Atmos home theatre?",
    a: "Yes. We handle end-to-end AV consultation, equipment pairing (Marantz, Denon, Yamaha, NAD, speakers, 4K projectors), wiring guidance, installation, and acoustic calibration across Mumbai.",
  },
  {
    q: "Do you also provide repair and technical support for existing AV receivers?",
    a: "Yes. Alongside new and tested pre-owned equipment sales, we offer supporting repair and technical diagnostics for AV receivers, stereo amplifiers, and home theatre systems with a clear estimate upfront.",
  },
];

export default function HomePage() {
  const featuredStock = MARKETPLACE_PRODUCTS.filter((p) => p.featured).slice(
    0,
    4
  );

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-grid-subtle pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel text-xs font-semibold text-slate-700 border border-blue-200/70">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>
                  4.9★ Verified Rating • Ghatkopar East, Mumbai • Pan-India
                  Delivery
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.1] text-dual-tone">
                {SITE_CONFIG.corePromise}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                <strong className="text-slate-900 font-semibold">
                  {SITE_CONFIG.brandName}
                </strong>{" "}
                — <em>{SITE_CONFIG.tagline}.</em> Discover curated{" "}
                <strong className="text-slate-800">
                  new AV equipment
                </strong>
                ,{" "}
                <strong className="text-slate-800">
                  tested pre-owned amplifiers &amp; AV receivers
                </strong>
                , and{" "}
                <strong className="text-slate-800">
                  custom Dolby Atmos home theatres
                </strong>{" "}
                backed by actual stock, transparent condition, and real load
                testing.
              </p>

              {/* CTA Row */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/marketplace"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold shadow-lg shadow-blue-700/20 transition"
                >
                  Explore Marketplace
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`tel:${SITE_CONFIG.callNumberHref}`}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl glass-panel text-slate-800 hover:text-blue-700 hover:border-blue-300 text-sm font-semibold transition"
                >
                  <Phone className="w-4 h-4 text-blue-700" />
                  Call {SITE_CONFIG.callNumberDisplay}
                </a>
              </div>

              {/* Interactive 3D-feel Rotary Amplifier Dial */}
              <div className="pt-2">
                <AmpDialShowcase />
              </div>

              {/* Featured Brands Strip */}
              <div className="pt-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 mb-2.5">
                  Authentic High-End Audio Brands We Deal In
                </p>
                <div className="flex flex-wrap gap-2">
                  {SITE_CONFIG.brands.map((brand) => (
                    <span
                      key={brand}
                      className="px-3 py-1 rounded-lg bg-white/80 border border-slate-200/80 text-xs font-bold tracking-wider text-slate-700"
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Instant Enquiry Card (Home Page Shortcode Spec) */}
            <div className="lg:col-span-5 lg:sticky lg:top-24" id="consultation">
              <EnquiryForm
                source="Home Page"
                title="Build Your Ideal Audio System"
                subtitle="New equipment, tested pre-owned stock, custom Dolby Atmos, or technical support — connect on WhatsApp in 1 click."
                compact={true}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Metrics Strip */}
      <section className="border-y border-slate-200/80 bg-white/75 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                <Star className="w-5 h-5" />
              </div>
              <div>
                <p className="text-lg font-bold text-slate-900">4.9 ★ Google</p>
                <p className="text-xs text-slate-600">
                  Verified Mumbai Customer Rating
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-lg font-bold text-slate-900">
                  1-Month Warranty
                </p>
                <p className="text-xs text-slate-600">
                  On All Tested Pre-Owned Units
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-lg font-bold text-slate-900">
                  Pan-India Delivery
                </p>
                <p className="text-xs text-slate-600">
                  Video-Verified Boxed Shipping
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="text-lg font-bold text-slate-900">
                  Live Demo Ready
                </p>
                <p className="text-xs text-slate-600">
                  Ghatkopar East • Refundable Token
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Service Pillars */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700 mb-2">
              Our Four Pillars
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              End-to-End Audio, Home Theatre &amp; AV Solutions
            </h2>
            <p className="text-slate-600 mt-3">
              From flagship new gear and transparently tested pre-owned
              amplifiers to custom Dolby Atmos rooms and specialist technical
              support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className={`glass-card rounded-3xl p-6 flex flex-col justify-between ${
                    pillar.featured
                      ? "ring-2 ring-blue-600/30 bg-white/95"
                      : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
                          pillar.featured
                            ? "bg-blue-700 text-white"
                            : "bg-blue-50 text-blue-700"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                          pillar.featured
                            ? "bg-blue-100 text-blue-800"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {pillar.tag}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {pillar.description}
                    </p>

                    <ul className="space-y-2 mb-6">
                      {pillar.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2 text-xs text-slate-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={pillar.href}
                    className={`w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-semibold transition ${
                      pillar.featured
                        ? "bg-blue-700 hover:bg-blue-800 text-white"
                        : "bg-slate-100 hover:bg-blue-50 text-slate-800 hover:text-blue-700"
                    }`}
                  >
                    {pillar.cta}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Marketplace Stock */}
      <section className="py-16 sm:py-20 bg-white/60 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700 mb-2">
                AmpNxt Marketplace
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Actual Stock. Transparent Condition. Real Testing.
              </h2>
              <p className="text-slate-600 mt-2">
                Browse curated new and bench-verified pre-owned amplifiers,
                soundbars, speakers, and 4K projectors.
              </p>
            </div>
            <Link
              href="/marketplace"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-blue-800 text-white text-sm font-semibold transition shrink-0"
            >
              View Full Marketplace
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredStock.map((item) => {
              const waLink = buildWhatsAppUrl(
                `Hello ${SITE_CONFIG.brandName}, I am interested in ${item.name} (${item.condition}). Please share current availability and pricing.`
              );
              return (
                <article
                  key={item.id}
                  className="glass-card rounded-3xl p-5 flex flex-col justify-between bg-white/90"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                        {item.condition}
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                        {item.status}
                      </span>
                    </div>

                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                      {item.brand}
                    </p>
                    <h3 className="text-base font-bold text-slate-900 mt-0.5 mb-2 leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-600 mb-3">
                      {item.shortSpec}
                    </p>
                    <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-3 mb-4">
                      {item.conditionNote}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-2 border-t border-slate-100">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-900">
                        {item.priceLabel}
                      </span>
                      <span className="text-slate-500">Pan-India</span>
                    </div>
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Enquire on WhatsApp
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pre-Owned Standard + 4-Step Process */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
                The AmpNxt Standard
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Tested Pre-Owned Amplifiers Without the Guesswork
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Every pre-owned amplifier and AV receiver at{" "}
                <strong className="text-slate-900">AmpNxt Solutions</strong> is
                sourced through client exchanges and thoroughly tested for
                channel balance, HDMI handshakes, and thermal stability under
                real playback load before listing.
              </p>
              <ul className="space-y-3">
                {[
                  "Not repaired, opened, or modified before sale (except optional internal Bluetooth kit where explicitly disclosed)",
                  "Backed by a 1-month tested warranty & refundable booking token",
                  "Live listening demo at our Ghatkopar East, Mumbai base",
                  "All-India boxed courier shipping available (charges applicable)",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/marketplace?condition=Tested%20Pre-Owned"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition"
                >
                  Browse Pre-Owned Stock
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-panel text-slate-800 hover:text-blue-700 text-sm font-semibold transition"
                >
                  Our Testing Standards
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 glass-panel rounded-3xl p-6 sm:p-8 bg-white/90">
              <h3 className="text-xl font-bold text-slate-900 mb-6">
                How Consultation &amp; Pan-India Delivery Works
              </h3>
              <ol className="space-y-5">
                {[
                  {
                    num: "01",
                    title: "Share Your Room & Audio Goal",
                    desc: "Tell us your room size, existing speakers, or preferred brand on WhatsApp for tailored recommendations.",
                  },
                  {
                    num: "02",
                    title: "Live Demo or Video Playback Test",
                    desc: "Audition the system in person at Ghatkopar East, or receive a live video test for Pan-India orders.",
                  },
                  {
                    num: "03",
                    title: "Reserve with Refundable Token",
                    desc: "Lock in verified stock with a refundable booking token and transparent pricing before dispatch.",
                  },
                  {
                    num: "04",
                    title: "Mumbai Installation or Boxed Courier",
                    desc: "Get clean on-site setup and calibration in Mumbai, or secure boxed delivery anywhere in India.",
                  },
                ].map((step) => (
                  <li key={step.num} className="flex items-start gap-4">
                    <span className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 font-bold text-sm flex items-center justify-center shrink-0 border border-blue-100">
                      {step.num}
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        {step.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Latest From Instagram */}
      <InstagramFeed />

      {/* Customer Reviews */}
      <section className="py-16 sm:py-20 bg-white/60 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700 mb-2">
              Customer Trust
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Rated 4.9 ★ by Mumbai Audio Enthusiasts
            </h2>
            <p className="text-slate-600 mt-2">
              Trusted for honest AV recommendations, verified Marantz &amp;
              Denon gear, and clean home theatre installations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote:
                  "Genuine expertise in amplifiers and high-end audio gear. Got honest advice and dependable support for my Marantz amplifier setup.",
                author: "Audio & Amplifier Customer • Mumbai",
              },
              {
                quote:
                  "Polite specialists and clean installation support for our home theatre system. Clear recommendations without pushing unnecessary upgrades.",
                author: "Home Theatre Client • Central Suburbs",
              },
              {
                quote:
                  "Transparent condition, proper load testing, and a live demo before purchase. Great destination for serious audio upgrades.",
                author: "Pre-Owned Audio Buyer • Mumbai",
              },
            ].map((review, i) => (
              <blockquote
                key={i}
                className="glass-card rounded-3xl p-6 bg-white/90 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-blue-600 mb-3">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="w-4 h-4 fill-blue-600" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-5 pt-3 border-t border-slate-100 text-xs font-semibold text-slate-500">
                  {review.author}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Audio Guides (Blogs) */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700 mb-2">
                Audio Knowledge &amp; Guides
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Insights from Our Audio Specialists
              </h2>
            </div>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
            >
              Read All Articles
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                href={`/blogs/${post.slug}`}
                className="glass-card rounded-3xl p-6 bg-white/90 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                    <span className="font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full">
                      {post.category}
                    </span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition leading-snug mb-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                  Read Guide <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 sm:py-20 bg-white/60 border-t border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700 mb-2">
              Common Questions
            </p>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3.5">
            {FAQS.map((faq, idx) => (
              <details
                key={faq.q}
                open={idx === 0}
                className="glass-panel rounded-2xl p-5 bg-white/90 group"
              >
                <summary className="font-semibold text-slate-900 text-sm sm:text-base cursor-pointer list-none flex items-center justify-between gap-4">
                  <span>{faq.q}</span>
                  <span className="text-blue-700 font-bold text-lg group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Showroom & Map Banner */}
      <section className="py-16 sm:py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-400">
                Visit Our Mumbai Showroom &amp; Service Base
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Experience Live Audio Demos in Ghatkopar East
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.address.full}</span>
              </p>
              <p className="text-xs text-slate-400">
                Plus Code: {SITE_CONFIG.address.plusCode} •{" "}
                {SITE_CONFIG.hours.summary}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={SITE_CONFIG.rating.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition"
                >
                  Open in Google Maps
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-semibold transition"
                >
                  Contact &amp; Directions
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl bg-slate-800 h-72 sm:h-80">
                <iframe
                  title="AmpNxt Solutions Ghatkopar East Location"
                  src={SITE_CONFIG.rating.googleMapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
