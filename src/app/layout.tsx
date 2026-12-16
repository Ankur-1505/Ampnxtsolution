import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";
import { ScrollProgressBar } from "@/components/MotionPrimitives";
import { LOCAL_BUSINESS_JSON_LD, SITE_CONFIG } from "@/lib/site-config";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.brandName} | Premium Audio, Home Theatre & Tested Pre-Owned AV in Mumbai & Pan-India`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "AmpNxt Solutions",
    "Premium Home Theatre Mumbai",
    "Dolby Atmos Installation Mumbai",
    "Tested Pre-Owned Amplifiers India",
    "Marantz Denon Yamaha NAD AVR Mumbai",
    "AV Consultation Ghatkopar East",
    "Amplifier Repair Mumbai",
    "Pan-India Audio Delivery",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.brandName,
    title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
    description: `${SITE_CONFIG.corePromise} New & tested pre-owned amplifiers, custom Dolby Atmos home theatres, and technical support in Mumbai with Pan-India boxed delivery.`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-acoustic-mesh text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900 relative">
        {/* Ambient Glassmorphism Refractive Orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="animate-orb-slow absolute -top-24 -left-20 w-[440px] h-[440px] rounded-full bg-blue-300/35 blur-[95px]" />
          <div className="animate-orb-slow absolute top-1/4 -right-24 w-[480px] h-[480px] rounded-full bg-sky-300/35 blur-[105px]" />
          <div className="absolute bottom-0 left-1/3 w-[520px] h-[360px] rounded-full bg-indigo-200/30 blur-[110px]" />
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(LOCAL_BUSINESS_JSON_LD),
          }}
        />
        <ScrollProgressBar />
        <Header />
        <main className="pb-20 md:pb-0 relative z-0">{children}</main>
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}
