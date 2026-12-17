import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EnquiryPopup } from "@/components/ui/EnquiryPopup";
import { FloatingContact } from "@/components/ui/FloatingContact";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter((item) => item.slug !== post.slug)
    .slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: {
      "@type": "Person",
      name: post.author.name,
      jobTitle: post.author.role,
    },
    publisher: {
      "@type": "Organization",
      name: "NextGen2AI",
    },
  };

  return (
    <>
      <Navbar />
      <EnquiryPopup autoOpen={false} />
      <FloatingContact />

      <main className="flex-1 bg-[#010103] pt-36 pb-24 relative overflow-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute top-24 left-1/4 w-[650px] h-[450px] rounded-full bg-[#3068F8]/10 blur-[150px]" />
          <div className="absolute bottom-24 right-1/4 w-[650px] h-[450px] rounded-full bg-[#FF0870]/8 blur-[150px]" />
        </div>

        <article className="w-full max-w-4xl mx-auto px-6 md:px-10 relative z-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#60A5FA] hover:text-white transition-colors mb-8"
          >
            <ArrowLeft size={16} />
            Back to AI Insights
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#3068F8]/15 text-[#60A5FA] border border-[#3068F8]/35">
              {post.category}
            </span>
            <span className="text-xs text-white/60 flex items-center gap-1.5">
              <Calendar size={13} />
              {post.publishedAt}
            </span>
            <span className="text-xs text-white/60 flex items-center gap-1.5">
              <Clock size={13} />
              {post.readTime}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-6">
            {post.title}
          </h1>

          <p className="text-lg text-white/75 leading-relaxed mb-8">{post.excerpt}</p>

          <div className="flex items-center gap-3 pb-8 mb-8 border-b border-white/10">
            <div className="w-10 h-10 rounded-full bg-[#0A1633] border border-[#3068F8]/40 flex items-center justify-center text-[#60A5FA]">
              <User size={18} />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">{post.author.name}</p>
              <p className="text-xs text-white/60">{post.author.role} • NextGen2AI</p>
            </div>
          </div>

          <div className="relative w-full h-64 sm:h-96 rounded-3xl overflow-hidden border border-white/10 mb-12">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="flex flex-col gap-10">
            {post.sections.map((section) => (
              <section key={section.heading} className="flex flex-col gap-4">
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-white/80 text-base md:text-lg leading-relaxed">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="flex flex-col gap-3 mt-1 bg-[#070E22]/80 border border-white/10 rounded-2xl p-6">
                    {section.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-white/85 text-sm md:text-base leading-relaxed"
                      >
                        <span className="w-2 h-2 rounded-full bg-[#FF0870] mt-2 flex-shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-12 pt-8 border-t border-white/10">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium text-white/80 bg-[#0A1633] border border-[#3068F8]/30 px-3 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Article CTA */}
          <div className="mt-12 bg-gradient-to-r from-[#0A1633] via-[#10204A] to-[#06292B] border border-[#3068F8]/35 rounded-3xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Want to implement this in your business?
              </h3>
              <p className="text-white/75 text-sm md:text-base">
                Talk with our Bangalore engineering & AI team to plan your architecture.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-semibold text-sm shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all whitespace-nowrap"
            >
              Start a Conversation
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <div className="mt-16">
              <h3 className="text-2xl font-bold text-white mb-6">More AI Insights</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="group bg-[#070E22]/85 border border-white/10 hover:border-[#3068F8]/50 rounded-2xl p-6 transition-colors flex flex-col justify-between gap-4"
                  >
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
                        {related.category}
                      </span>
                      <h4 className="text-lg font-bold text-white group-hover:text-[#60A5FA] transition-colors mt-2 mb-2">
                        {related.title}
                      </h4>
                      <p className="text-sm text-white/65 line-clamp-2">
                        {related.excerpt}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-emerald-400 inline-flex items-center gap-1">
                      Read Article <ArrowRight size={13} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </main>

      <Footer />
    </>
  );
}
