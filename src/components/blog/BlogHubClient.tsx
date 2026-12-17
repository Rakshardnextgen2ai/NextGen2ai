"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { Search, Calendar, Clock, ArrowRight, Sparkles, User } from "lucide-react";
import { blogCategories, type BlogCategory, type BlogPost } from "@/data/blog";

interface BlogHubClientProps {
  posts: BlogPost[];
}

export function BlogHubClient({ posts }: BlogHubClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | BlogCategory>("All");
  const [query, setQuery] = useState("");

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [posts, selectedCategory, query]);

  const featuredPost = filteredPosts[0];
  const remainingPosts = filteredPosts.slice(1);

  return (
    <main className="flex-1 bg-[#010103] pt-36 pb-24 relative overflow-hidden">
      {/* Ambient Background Glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-20 left-1/4 w-[700px] h-[500px] rounded-full bg-[#3068F8]/10 blur-[150px]" />
        <div className="absolute bottom-20 right-1/4 w-[700px] h-[500px] rounded-full bg-[#FF0870]/8 blur-[150px]" />
      </div>

      <div className="w-full max-w-[1920px] mx-auto px-6 md:px-12 xl:px-24 relative z-10">
        {/* Hero Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#60A5FA] border border-[#3068F8]/40 rounded-full px-4 py-1.5 mb-6 bg-[#0A1633]/80">
            <Sparkles size={14} className="text-[#FF0870]" />
            NextGen2AI Insights
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-5">
            AI Engineering &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3068F8] via-[#A855F7] to-[#FF0870]">
              Automation Insights
            </span>
          </h1>

          <p className="text-lg text-white/75 leading-relaxed">
            Practical architecture guides, cybersecurity practices, and real-world playbooks for building intelligent, scalable digital products.
          </p>
        </div>

        {/* Search & Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-12 pb-8 border-b border-white/10">
          <div className="flex flex-wrap gap-2.5">
            {(["All", ...blogCategories] as const).map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#0A1633] border-[#3068F8] text-white shadow-[0_0_20px_rgba(48,104,248,0.25)]"
                      : "bg-white/5 border-white/10 text-white/70 hover:text-white hover:border-white/25"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/45 pointer-events-none"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles or tags..."
              aria-label="Search articles"
              className="w-full bg-[#070E22] border border-white/15 rounded-full pl-11 pr-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#3068F8]"
            />
          </div>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="bg-[#070E22]/80 border border-white/10 rounded-3xl p-12 text-center">
            <p className="text-white text-lg font-semibold mb-2">No matching articles found</p>
            <p className="text-white/60 text-sm mb-6">
              Try clearing your search term or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setQuery("");
              }}
              className="px-5 py-2.5 rounded-full text-sm font-semibold bg-[#3068F8] hover:bg-[#2563EB] text-white transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-12">
            {/* Featured Article */}
            {featuredPost && (
              <motion.article
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="group bg-[#070E22]/90 border border-white/10 hover:border-[#3068F8]/50 rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-colors shadow-2xl"
              >
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="lg:col-span-6 relative min-h-[260px] lg:min-h-[380px] overflow-hidden block"
                >
                  <Image
                    src={featuredPost.coverImage}
                    alt={featuredPost.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070E22] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#070E22]/40" />
                </Link>

                <div className="lg:col-span-6 p-8 md:p-10 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FF0870]/15 text-[#FF6BA8] border border-[#FF0870]/35">
                        Featured • {featuredPost.category}
                      </span>
                      <span className="text-xs text-white/60 flex items-center gap-1.5">
                        <Calendar size={13} />
                        {featuredPost.publishedAt}
                      </span>
                      <span className="text-xs text-white/60 flex items-center gap-1.5">
                        <Clock size={13} />
                        {featuredPost.readTime}
                      </span>
                    </div>

                    <Link href={`/blog/${featuredPost.slug}`}>
                      <h2 className="text-2xl md:text-3xl font-bold text-white group-hover:text-[#60A5FA] transition-colors mb-4 leading-snug">
                        {featuredPost.title}
                      </h2>
                    </Link>

                    <p className="text-white/75 text-base leading-relaxed mb-6">
                      {featuredPost.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {featuredPost.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs text-white/75 bg-white/5 border border-white/10 px-3 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-5 border-t border-white/10">
                    <div className="flex items-center gap-2.5 text-sm text-white/80">
                      <User size={15} className="text-[#60A5FA]" />
                      <span className="font-medium">{featuredPost.author.name}</span>
                      <span className="text-white/45">• {featuredPost.author.role}</span>
                    </div>

                    <Link
                      href={`/blog/${featuredPost.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                    >
                      Read Article
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            )}

            {/* Remaining Articles Grid */}
            {remainingPosts.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {remainingPosts.map((post, index) => (
                  <motion.article
                    key={post.slug}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    className="group bg-[#070E22]/90 border border-white/10 hover:border-[#3068F8]/50 rounded-3xl overflow-hidden flex flex-col transition-colors shadow-xl"
                  >
                    <Link
                      href={`/blog/${post.slug}`}
                      className="relative h-52 w-full overflow-hidden block"
                    >
                      <Image
                        src={post.coverImage}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#070E22] via-transparent to-transparent opacity-80" />
                    </Link>

                    <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 mb-3">
                          <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#3068F8]/15 text-[#60A5FA] border border-[#3068F8]/35">
                            {post.category}
                          </span>
                          <span className="text-xs text-white/55 flex items-center gap-1">
                            <Clock size={12} />
                            {post.readTime}
                          </span>
                        </div>

                        <Link href={`/blog/${post.slug}`}>
                          <h3 className="text-xl font-bold text-white group-hover:text-[#60A5FA] transition-colors mb-3 leading-snug">
                            {post.title}
                          </h3>
                        </Link>

                        <p className="text-white/70 text-sm leading-relaxed mb-4">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-white/10">
                        <span className="text-xs text-white/60">
                          {post.author.name}
                        </span>
                        <Link
                          href={`/blog/${post.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                        >
                          Read More
                          <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
