import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";

export const metadata: Metadata = {
  title: "Audio & Home Theatre Blogs — Guides by AmpNxt Solutions",
  description:
    "Practical audio engineering guides from AmpNxt Solutions: Dolby Atmos 5.1 vs 5.1.2, speaker impedance matching, pre-owned amplifier buying checklists, and stereo vs AVR comparisons.",
};

export default function BlogsPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700 inline-flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            AmpNxt Audio Guides &amp; Blogs
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-dual-tone">
            Practical Guides for Better Sound &amp; Smarter AV Upgrades
          </h1>
          <p className="text-slate-600 text-base leading-relaxed">
            Straightforward engineering advice for Mumbai and Indian home
            theatre owners — covering Dolby Atmos room design, impedance
            matching, and pre-owned amplifier verification.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blogs/${post.slug}`}
              className="glass-card rounded-3xl p-7 bg-white/95 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                  <span className="font-semibold text-blue-700 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span>
                    {post.publishedAt} • {post.readTime}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-slate-900 group-hover:text-blue-700 transition leading-snug mb-3">
                  {post.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {post.excerpt}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700">
                Read Full Guide <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
