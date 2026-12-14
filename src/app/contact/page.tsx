import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone, Star } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact Us — Book a Live Audio Demo in Ghatkopar East, Mumbai",
  description:
    "Contact AmpNxt Solutions in Ghatkopar East, Mumbai to book a live listening demo, check tested pre-owned amplifier stock, or plan a custom Dolby Atmos home theatre.",
};

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
            Contact AmpNxt Solutions
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-dual-tone">
            Start Your AmpNxt Consultation
          </h1>
          <p className="text-slate-600 text-base leading-relaxed">
            Book a live listening demo at our Ghatkopar East showroom, request a
            video playback test for Pan-India delivery, or schedule a home
            theatre site visit across Mumbai.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Full Consultation Form */}
          <div className="lg:col-span-7">
            <EnquiryForm
              source="Contact Page"
              title="Start Your AmpNxt Consultation"
              subtitle="Tell us what you need and our specialist will contact you."
              compact={false}
            />
          </div>

          {/* Right: Direct Contact & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel rounded-3xl p-6 bg-white/95 space-y-4">
              <h2 className="text-lg font-bold text-slate-900">
                Showroom &amp; Service Base
              </h2>
              <div className="space-y-3.5 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">
                      {SITE_CONFIG.brandName}
                    </p>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                      {SITE_CONFIG.address.full}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Plus Code: {SITE_CONFIG.address.plusCode}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-blue-700 shrink-0" />
                  <a
                    href={`tel:${SITE_CONFIG.callNumberHref}`}
                    className="font-semibold text-slate-900 hover:text-blue-700"
                  >
                    {SITE_CONFIG.callNumberDisplay}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-blue-700 shrink-0" />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="font-medium text-slate-700 hover:text-blue-700"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm text-slate-600">
                    <p>{SITE_CONFIG.hours.weekdays}</p>
                    <p>{SITE_CONFIG.hours.sunday}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-2.5">
                <a
                  href={SITE_CONFIG.rating.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold transition"
                >
                  Open in Google Maps
                </a>
                <a
                  href={SITE_CONFIG.rating.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition"
                >
                  <Star className="w-3.5 h-3.5 text-blue-700 fill-blue-700" />
                  4.9★ Google Profile
                </a>
              </div>
            </div>

            <div className="glass-panel rounded-3xl overflow-hidden bg-white/90 h-64">
              <iframe
                title="AmpNxt Solutions Map"
                src={SITE_CONFIG.rating.googleMapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
