"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { blogs, courses } from "@/data/mockData";
import { getImagePrefix } from "@/utils/util";
import CourseCard from "@/components/Common/CourseCard";
import PreviewModal from "@/components/Common/PreviewModal";

export default function BlogDetailsClient({ blogId }) {
  const post = blogs.find((b) => b.id === blogId) || blogs[0];
  const [previewCourse, setPreviewCourse] = useState(null);
  const prefix = getImagePrefix();

  const recommendedCourses = courses
    .filter((c) => c.category === post.relatedCategory)
    .slice(0, 3);

  return (
    <main className="bg-slateGray min-h-screen py-10 pb-20">
      <div className="container mx-auto lg:max-w-screen-xl px-4">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Articles
        </Link>

        {/* Article Container */}
        <article className="mx-auto max-w-4xl rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm">
          <div className="aspect-[16/8] w-full bg-slate-100">
            <img
              src={`${prefix}${post.coverImage.replace(/^\//, "")}`}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
              <span className="rounded-full bg-indigo-50 px-3 py-1 font-bold text-primary">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-midnight_text">
                <User className="w-3.5 h-3.5 text-primary" />
                {post.author}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-midnight_text leading-tight">
              {post.title}
            </h1>

            <p className="text-base sm:text-lg font-medium text-slate-600 border-l-4 border-primary pl-4">
              {post.excerpt}
            </p>

            <div className="space-y-5 pt-2 text-base text-slate-700 leading-relaxed">
              {post.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        </article>

        {/* Recommended Courses Related to Topic */}
        {recommendedCourses.length > 0 && (
          <section className="mt-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  Continue Learning
                </span>
                <h2 className="text-2xl font-extrabold text-midnight_text">
                  Recommended Courses in {post.relatedCategory}
                </h2>
              </div>
              <Link
                href={`/courses?category=${encodeURIComponent(
                  post.relatedCategory
                )}`}
                className="text-sm font-semibold text-primary hover:underline"
              >
                Explore all {post.relatedCategory} courses →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onPreview={setPreviewCourse}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      <PreviewModal
        course={previewCourse}
        isOpen={Boolean(previewCourse)}
        onClose={() => setPreviewCourse(null)}
      />
    </main>
  );
}
