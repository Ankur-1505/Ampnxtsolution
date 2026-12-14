import { Phone, MessageCircle } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";

export function MobileBar() {
  const waUrl = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.brandName}, I'd like to enquire about audio equipment / book a demo.`
  );

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur-lg border-t border-slate-200 px-3 py-2.5 grid grid-cols-2 gap-2.5 shadow-[0_-8px_24px_rgba(15,23,42,0.08)]"
      aria-label="Quick Contact Actions"
    >
      <a
        href={`tel:${SITE_CONFIG.callNumberHref}`}
        className="inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold"
      >
        <Phone className="w-4 h-4" />
        Call {SITE_CONFIG.callNumberDisplay}
      </a>
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold"
      >
        <MessageCircle className="w-4 h-4" />
        WhatsApp Demo
      </a>
    </div>
  );
}
