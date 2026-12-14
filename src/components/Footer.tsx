import Link from "next/link";
import { MapPin, Phone, Mail, Clock, MessageCircle, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import { AmpNxtLogo } from "@/components/AmpNxtLogo";

export function Footer() {
  const year = 2026;
  const demoWaUrl = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.brandName}, I'd like to book a live listening demo at your Ghatkopar East showroom.`
  );

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" aria-label="AmpNxt Solutions Home">
              <AmpNxtLogo variant="dark" showSubtitle={true} size="md" />
            </Link>
            <p className="text-xs text-sky-300 font-medium">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed">
              Mumbai&apos;s dedicated destination for premium audio equipment,
              tested pre-owned amplifiers &amp; AV receivers, custom Dolby Atmos
              home theatres, and specialist technical support.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={demoWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-600 text-white text-xs font-semibold transition"
              >
                Book Demo
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/marketplace" className="hover:text-white transition">
                  Marketplace
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition">
                  Services &amp; Projects
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-white transition">
                  Audio Guides &amp; Blogs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Marketplace Categories */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Marketplace
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/marketplace?category=amplifiers"
                  className="hover:text-white transition"
                >
                  Amplifiers &amp; AV Receivers
                </Link>
              </li>
              <li>
                <Link
                  href="/marketplace?category=soundbars"
                  className="hover:text-white transition"
                >
                  Dolby Atmos Soundbars
                </Link>
              </li>
              <li>
                <Link
                  href="/marketplace?category=speakers"
                  className="hover:text-white transition"
                >
                  Speakers &amp; Subwoofers
                </Link>
              </li>
              <li>
                <Link
                  href="/marketplace?category=projectors"
                  className="hover:text-white transition"
                >
                  4K Home Cinema Projectors
                </Link>
              </li>
              <li>
                <Link
                  href="/marketplace?condition=Tested%20Pre-Owned"
                  className="text-sky-300 hover:text-sky-200 transition"
                >
                  Tested Pre-Owned Stock →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Location */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Showroom &amp; Base
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>
                  {SITE_CONFIG.address.line1}, {SITE_CONFIG.address.line2},{" "}
                  {SITE_CONFIG.address.city} {SITE_CONFIG.address.postalCode}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <a
                  href={`tel:${SITE_CONFIG.callNumberHref}`}
                  className="hover:text-white transition"
                >
                  {SITE_CONFIG.callNumberDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>
                  {SITE_CONFIG.hours.weekdays}
                  <br />
                  {SITE_CONFIG.hours.sunday}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {year} {SITE_CONFIG.brandName}. All rights reserved. Pan-India
            Boxed Delivery from Mumbai.
          </p>
          <div className="flex items-center gap-5">
            <a
              href={SITE_CONFIG.rating.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300 transition"
            >
              Google Profile (4.9★)
            </a>
            <a
              href={SITE_CONFIG.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300 transition"
            >
              Instagram
            </a>
            <a
              href={SITE_CONFIG.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300 transition"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
