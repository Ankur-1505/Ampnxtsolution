import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, MessageCircle } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const waUrl = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.brandName}, I just read "${post.title}" and would like specialist advice for my audio setup.`
  );

  return (
    <article className="py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Audio Guides
        </Link>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <span className="font-semibold text-blue-700 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
              {post.category}
            </span>
            <span>{post.publishedAt}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {post.title}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            {post.excerpt}
          </p>
        </header>

        {/* Key Takeaways Box (AEO/GEO Friendly Summary) */}
        <div className="glass-panel rounded-3xl p-6 bg-white/95 border border-blue-100 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
            Key Takeaways
          </p>
          <ul className="space-y-2">
            {post.keyTakeaways.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm text-slate-700"
              >
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Sections */}
        <div className="space-y-8">
          {post.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-sm sm:text-base text-slate-700 leading-relaxed"
                >
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        {/* Consultation CTA */}
        <div className="rounded-3xl bg-slate-900 text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-sky-400">
              Need Tailored Advice?
            </p>
            <h3 className="text-lg font-bold mt-1">
              Talk to an AmpNxt Audio Specialist
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Share your room dimensions or existing speakers for honest
              equipment matching.
            </p>
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
