import { BlackbexWipeHero } from "@/components/BlackbexWipeHero";
import { EnquiryForm } from "@/components/EnquiryForm";
import { NestoriaInspiredHome } from "@/components/NestoriaInspiredHome";
import { InstagramFeed } from "@/components/InstagramFeed";
import { BrandMarquee, RevealSection } from "@/components/MotionPrimitives";
import { ShieldCheck, Truck } from "lucide-react";

export default function HomePage() {
  return (
    <>
      {/* Full-Viewport Blackbex-Inspired Directional Curtain-Wipe Animated Hero */}
      <BlackbexWipeHero />

      {/* Clean White & Cobalt-Blue Sections Below (4 Value Cards, Why Choose, Featured 3-Col, 3-Step Flow, Reviews, CTA) */}
      <NestoriaInspiredHome hideHero={true} />

      {/* Gliding Flagship Brand Ribbon */}
      <BrandMarquee />

      {/* Working Consultation & Live Demo Form */}
      <section
        id="consultation"
        className="py-16 sm:py-20 bg-white border-b border-slate-200/75"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                Direct AV Consultation
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight leading-tight">
                Book a live listening session or check current stock.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Tell us your room size, preferred brand (Marantz, Denon, Yamaha,
                NAD), or Dolby Atmos goals. Our Ghatkopar East specialists
                respond directly on WhatsApp.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl border border-[#e6edf7] bg-[#f8fbff] p-4 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      1-Month Warranty
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Unopened, load-tested pre-owned units
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl border border-[#e6edf7] bg-[#f8fbff] p-4 flex items-start gap-3">
                  <Truck className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Pan-India Courier
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Live video playback test before dispatch
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <EnquiryForm
                source="Home Page"
                title="Build Your Ideal Audio System"
                subtitle="Tell us what you need — new gear, tested pre-owned stock, Dolby Atmos, or technical support."
                compact={true}
              />
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Latest From Instagram */}
      <InstagramFeed />
    </>
  );
}
