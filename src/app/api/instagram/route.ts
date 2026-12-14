import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/lib/site-config";

export interface InstagramPost {
  id: string;
  caption: string;
  mediaUrl: string;
  permalink: string;
  timestamp: string;
  mediaType: "IMAGE" | "CAROUSEL_ALBUM" | "VIDEO";
  tag: string;
}

const CURATED_FALLBACK_POSTS: InstagramPost[] = [
  {
    id: "ampnxt-ig-1",
    caption:
      "Book a live audio listening demo at our Ghatkopar East, Mumbai showroom before you commit. Hear Marantz, Denon, Yamaha & NAD side by side.",
    mediaUrl: "/images/instagram/post-1-live-demo.jpg",
    permalink: SITE_CONFIG.social.instagram,
    timestamp: "2026-12-17T15:00:00Z",
    mediaType: "IMAGE",
    tag: "Live Demo",
  },
  {
    id: "ampnxt-ig-2",
    caption:
      "Subwoofer placement mistakes that ruin living-room bass — and how proper room calibration transforms movie nights.",
    mediaUrl: "/images/instagram/post-2-subwoofer.jpg",
    permalink: SITE_CONFIG.social.instagram,
    timestamp: "2026-12-17T05:30:00Z",
    mediaType: "IMAGE",
    tag: "Home Theatre",
  },
  {
    id: "ampnxt-ig-3",
    caption:
      "Stereo Amplifier vs AV Receiver: choosing the right heart for your music & Dolby Atmos home theatre setup.",
    mediaUrl: "/images/instagram/post-3-stereo-vs-avr.jpg",
    permalink: SITE_CONFIG.social.instagram,
    timestamp: "2026-12-16T05:30:00Z",
    mediaType: "IMAGE",
    tag: "Buying Guide",
  },
  {
    id: "ampnxt-ig-4",
    caption:
      "Top 4 flagship audio brands trusted by enthusiasts — Marantz, Denon, Yamaha & NAD. Available new & bench-tested pre-owned.",
    mediaUrl: "/images/instagram/post-4-top-brands.jpg",
    permalink: SITE_CONFIG.social.instagram,
    timestamp: "2026-12-16T09:00:00Z",
    mediaType: "CAROUSEL_ALBUM",
    tag: "Top Brands",
  },
  {
    id: "ampnxt-ig-5",
    caption:
      "Speaker impedance (4, 6 & 8 Ohm) explained: protect your amplifier from overheating and match speakers accurately.",
    mediaUrl: "/images/instagram/post-5-impedance.jpg",
    permalink: SITE_CONFIG.social.instagram,
    timestamp: "2026-12-15T05:30:00Z",
    mediaType: "IMAGE",
    tag: "Audio Tech",
  },
  {
    id: "ampnxt-ig-6",
    caption:
      "Pan-India boxed courier delivery from Mumbai — live video playback test + 1-month tested warranty + refundable booking token.",
    mediaUrl: "/images/instagram/post-6-pan-india.jpg",
    permalink: SITE_CONFIG.social.instagram,
    timestamp: "2026-12-14T15:00:00Z",
    mediaType: "IMAGE",
    tag: "Pan-India",
  },
];

interface GraphMediaItem {
  id: string;
  caption?: string;
  media_url?: string;
  thumbnail_url?: string;
  permalink?: string;
  timestamp?: string;
  media_type?: "IMAGE" | "CAROUSEL_ALBUM" | "VIDEO";
}

export async function GET() {
  const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;

  if (accessToken) {
    try {
      const fields =
        "id,caption,media_url,thumbnail_url,permalink,timestamp,media_type";
      const url = `https://graph.instagram.com/me/media?fields=${fields}&limit=6&access_token=${encodeURIComponent(
        accessToken
      )}`;

      const res = await fetch(url, { next: { revalidate: 1800 } });
      if (res.ok) {
        const json = (await res.json()) as { data?: GraphMediaItem[] };
        if (Array.isArray(json.data) && json.data.length > 0) {
          const livePosts: InstagramPost[] = json.data
            .filter((item) => item.media_url || item.thumbnail_url)
            .slice(0, 6)
            .map((item) => ({
              id: item.id,
              caption:
                item.caption || "Latest audio update from AmpNxt Solutions.",
              mediaUrl:
                item.media_type === "VIDEO"
                  ? item.thumbnail_url || item.media_url || ""
                  : item.media_url || "",
              permalink: item.permalink || SITE_CONFIG.social.instagram,
              timestamp: item.timestamp || new Date().toISOString(),
              mediaType: item.media_type || "IMAGE",
              tag: "Instagram Live",
            }));

          if (livePosts.length > 0) {
            return NextResponse.json({
              source: "instagram_graph_api",
              posts: livePosts,
            });
          }
        }
      }
    } catch {
      // Fall back cleanly to curated AmpNxt posts when Graph API is unreachable
    }
  }

  return NextResponse.json({
    source: "synced_showcase",
    posts: CURATED_FALLBACK_POSTS,
  });
}
