"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Layers } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import {
  CURATED_INSTAGRAM_POSTS,
  type InstagramPost,
} from "@/data/instagram";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const IS_STATIC_PAGES = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

export function InstagramFeed() {
  const [posts, setPosts] = useState<InstagramPost[]>(CURATED_INSTAGRAM_POSTS);
  const [source, setSource] = useState<string>("synced_showcase");

  useEffect(() => {
    if (IS_STATIC_PAGES) return;
    let active = true;
    fetch("/api/instagram")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { source?: string; posts?: InstagramPost[] } | null) => {
        if (!active || !data) return;
        if (Array.isArray(data.posts) && data.posts.length > 0) {
          setPosts(data.posts);
          setSource(data.source || "synced_showcase");
        }
      })
      .catch(() => {
        // Keep curated showcase posts cleanly on static hosts
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="py-16 sm:py-20 glass-section border-y border-white/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-700 mb-2">
              <InstagramIcon className="w-4 h-4" />
              <span>Latest From Instagram</span>
              {source === "instagram_graph_api" && (
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] tracking-normal normal-case font-semibold">
                  Live Synced
                </span>
              )}
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Showroom Updates, Audio Tips &amp; Stock Highlights
            </h2>
            <p className="text-slate-600 mt-2">
              Follow our daily audio engineering insights, Dolby Atmos tips, and
              tested pre-owned arrivals.
            </p>
          </div>

          <a
            href={SITE_CONFIG.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass-panel hover:border-blue-300 text-slate-900 hover:text-blue-700 text-sm font-semibold transition shrink-0"
          >
            <InstagramIcon className="w-4 h-4 text-blue-700" />
            Follow on Instagram
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <a
              key={post.id}
              href={post.permalink}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card rounded-3xl overflow-hidden flex flex-col group"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.mediaUrl}
                  alt={post.caption.slice(0, 90)}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                {post.mediaType === "CAROUSEL_ALBUM" && (
                  <span className="absolute top-3 right-3 w-7 h-7 rounded-full bg-slate-900/75 text-white flex items-center justify-center backdrop-blur-md">
                    <Layers className="w-3.5 h-3.5" />
                  </span>
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                    {post.tag}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed line-clamp-3">
                    {post.caption}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 group-hover:text-blue-800">
                  View on Instagram
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
