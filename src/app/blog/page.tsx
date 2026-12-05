"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Calendar, Clock, ArrowRight, BookOpen } from "lucide-react";
import { blogs, CATEGORIES } from "@/data/mockData";
import { getImagePrefix } from "@/utils/util";

export default function BlogListingPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const prefix = getImagePrefix();

  const filteredBlogs =
    selectedCategory === "All"
      ? blogs
      : blogs.filter((b) => b.category === selectedCategory);

  return (
    <main className="bg-slateGray min-h-screen py-10 pb-20">
      <div className="container mx-auto lg:max-w-screen-xl px-4 space-y-10">
        {/* Header */}
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary mb-2">
              <BookOpen className="w-4 h-4" />
              Engineering, AI &amp; Design Insights
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-midnight_text">
              The NeuroLearn Journal
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Deep-dive technical guides, curriculum insights, and career
              strategies written by our marketplace instructors.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {["All", ...CATEGORIES.map((c) => c.name)].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                  selectedCategory === cat
                    ? "bg-primary text-white shadow-sm"
                    : "bg-slateGray text-slate-600 hover:bg-indigo-50 hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBlogs.map((post) => (
            <article
              key={post.id}
              className="group rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between"
            >
              <div>
                <Link
                  href={`/blog/${post.id}`}
                  className="block aspect-[16/10] overflow-hidden bg-slate-100"
                >
                  <img
                    src={`${prefix}${post.coverImage.replace(/^\//, "")}`}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 text-xs mb-2.5">
                    <span className="rounded-full bg-indigo-50 px-3 py-0.5 font-bold text-primary">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-400">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <Link href={`/blog/${post.id}`}>
                    <h2 className="text-lg font-bold text-midnight_text leading-snug group-hover:text-primary transition">
                      {post.title}
                    </h2>
                  </Link>

                  <p className="mt-2 text-sm text-slate-600 line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-midnight_text">{post.author}</p>
                  <p className="text-slate-400 inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {post.date}
                  </p>
                </div>

                <Link
                  href={`/blog/${post.id}`}
                  className="inline-flex items-center gap-1 font-bold text-primary hover:underline"
                >
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
