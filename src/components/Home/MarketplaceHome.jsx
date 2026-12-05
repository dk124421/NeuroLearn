"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  Search,
  Sparkles,
  Code2,
  BrainCircuit,
  BarChart3,
  Palette,
  CloudCog,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Copy,
  Check,
  Star,
  Users,
  BookOpen,
  Clock,
  Tag,
  Compass,
} from "lucide-react";
import {
  courses,
  instructors,
  learningPaths,
  CATEGORIES,
} from "@/data/mockData";
import { useBehavior } from "@/context/BehaviorContext";
import { getImagePrefix } from "@/utils/util";
import CourseCard from "@/components/Common/CourseCard";
import PreviewModal from "@/components/Common/PreviewModal";

const ICON_MAP = {
  Code2,
  BrainCircuit,
  BarChart3,
  Palette,
  CloudCog,
  TrendingUp,
};

export default function MarketplaceHome() {
  const router = useRouter();
  const { analytics, trackSearch, trackCategoryVisit } = useBehavior();
  const [heroQuery, setHeroQuery] = useState("");
  const [previewCourse, setPreviewCourse] = useState(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const prefix = getImagePrefix();

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const q = heroQuery.trim();
    if (q) {
      trackSearch(q);
      router.push(`/courses?q=${encodeURIComponent(q)}`);
    } else {
      router.push("/courses");
    }
  };

  const handleQuickTag = (tag) => {
    trackSearch(tag);
    router.push(`/courses?q=${encodeURIComponent(tag)}`);
  };

  const handleCategoryClick = (catName) => {
    trackCategoryVisit(catName);
    router.push(`/courses?category=${encodeURIComponent(catName)}`);
  };

  const handleCopyCoupon = async () => {
    try {
      await navigator.clipboard.writeText("LEARN20");
    } catch {
      // Fallback ignored
    }
    setCopiedCode(true);
    toast.success("Coupon code LEARN20 copied! Apply at checkout for 20% off.");
    setTimeout(() => setCopiedCode(false), 2500);
  };

  const featuredCourses = courses.filter((c) => c.isFeatured).slice(0, 6);
  const bestsellerCourses = courses.filter((c) => c.isBestseller).slice(0, 4);
  const recommendedTop = analytics.recommendedCourses.slice(0, 4);

  return (
    <main className="bg-white">
      {/* 1. Hero Banner */}
      <section className="bg-slateGray pt-10 pb-16 lg:py-20 overflow-hidden">
        <div className="container mx-auto lg:max-w-screen-xl px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>AI-Powered Course Discovery • 20% off with LEARN20</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-midnight_text leading-tight tracking-tight">
                Advance your engineering &amp; AI skills with{" "}
                <span className="text-primary">personalized</span> paths.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Explore {courses.length}+ hands-on courses taught by industry
                leaders. Our real-time AI behavior engine adapts recommendations
                to your goals as you browse.
              </p>

              {/* Search Bar */}
              <form
                onSubmit={handleHeroSearch}
                className="relative rounded-full bg-white shadow-input-shadow border border-slate-200/80 p-1.5 flex items-center"
              >
                <input
                  type="text"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder="Search React, RAG, Python, Kubernetes..."
                  aria-label="Search courses"
                  className="w-full bg-transparent pl-5 pr-4 py-3 text-sm sm:text-base text-midnight_text placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 inline-flex items-center gap-2 rounded-full bg-secondary hover:bg-primary px-6 py-3 text-sm font-semibold text-white transition"
                >
                  <Search className="w-4 h-4" />
                  <span className="hidden sm:inline">Search</span>
                </button>
              </form>

              {/* Popular Searches */}
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-slate-500">Trending:</span>
                {["Next.js", "LLM & RAG", "Python", "Figma", "Kubernetes"].map(
                  (tag) => (
                    <button
                      key={tag}
                      onClick={() => handleQuickTag(tag)}
                      className="rounded-full bg-white border border-slate-200 px-3 py-1 font-medium text-slate-600 hover:border-primary hover:text-primary transition"
                    >
                      {tag}
                    </button>
                  )
                )}
              </div>

              {/* Trust Pillars */}
              <div className="flex flex-wrap items-center gap-6 pt-2 text-sm font-medium text-midnight_text">
                {["Flexible Pace", "Career Tracks", "Verified Certificates"].map(
                  (pillar) => (
                    <div key={pillar} className="flex items-center gap-2">
                      <img
                        src={`${prefix}images/banner/check-circle.svg`}
                        alt="check"
                        className="w-5 h-5"
                      />
                      <span>{pillar}</span>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center relative">
              <div className="relative w-full max-w-lg">
                <img
                  src={`${prefix}images/banner/mahila.png`}
                  alt="Online learning marketplace hero"
                  className="w-full h-auto object-contain drop-shadow-xl"
                />
                <Link
                  href="/ai-insights"
                  className="hidden sm:flex items-center gap-3 absolute bottom-6 -left-2 rounded-2xl bg-white/95 backdrop-blur-md border border-indigo-100 px-4 py-3 shadow-xl hover:scale-105 transition"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-primary">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
                      Live AI Intent
                    </p>
                    <p className="text-sm font-extrabold text-midnight_text">
                      {analytics.enrollmentIndicator.score}% •{" "}
                      <span className="text-primary">
                        {analytics.enrollmentIndicator.label}
                      </span>
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* Trusted Companies Strip */}
          <div className="mt-14 pt-8 border-t border-slate-200/70">
            <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400 mb-6">
              Trusted by learners at leading engineering organizations
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-6 items-center justify-items-center opacity-75">
              {["airbnb", "google", "microsoft", "fedex", "hubspot", "walmart"].map(
                (company) => (
                  <img
                    key={company}
                    src={`${prefix}images/companies/${company}.svg`}
                    alt={company}
                    className="h-7 w-auto object-contain grayscale hover:grayscale-0 transition"
                  />
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Subject Categories Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto lg:max-w-screen-xl px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Explore Disciplines
              </span>
              <h2 className="mt-1 text-2xl sm:text-4xl font-extrabold text-midnight_text">
                Subject Categories
              </h2>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              View full catalog <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CATEGORIES.map((cat) => {
              const IconComp = ICON_MAP[cat.icon] || Code2;
              const count = courses.filter(
                (c) => c.category === cat.name
              ).length;
              return (
                <button
                  key={cat.slug}
                  onClick={() => handleCategoryClick(cat.name)}
                  className="group text-left rounded-2xl border border-slate-200 bg-white p-6 hover:border-primary/40 hover:shadow-lg transition-all flex items-start gap-4"
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${cat.accent} text-white shadow-sm group-hover:scale-110 transition-transform`}
                  >
                    <IconComp className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-midnight_text group-hover:text-primary transition">
                        {cat.name}
                      </h3>
                      <span className="rounded-full bg-slateGray px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                        {count} courses
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. AI Personalized Recommendations For You */}
      <section className="py-16 bg-gradient-to-b from-indigo-50/70 to-white border-y border-indigo-100/70">
        <div className="container mx-auto lg:max-w-screen-xl px-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                Real-Time AI Recommendation Engine
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-midnight_text">
                AI Personalized Recommendations For You
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Top match category:{" "}
                <span className="font-bold text-primary">
                  {analytics.preferredCategories[0]?.category || "Web Development"}
                </span>{" "}
                • Preferred price range:{" "}
                <span className="font-bold text-midnight_text">
                  {analytics.priceRange.formattedRange}
                </span>
              </p>
            </div>

            <Link
              href="/ai-insights"
              className="inline-flex items-center gap-2 self-start lg:self-auto rounded-full bg-midnight_text px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-primary transition shadow-sm"
            >
              <Sparkles className="w-4 h-4" />
              Open AI Behavior Dashboard
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendedTop.map(({ course, reason }) => (
              <CourseCard
                key={course.id}
                course={course}
                highlightReason={reason}
                onPreview={setPreviewCourse}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Courses */}
      <section className="py-16 bg-white">
        <div className="container mx-auto lg:max-w-screen-xl px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Curated Selection
              </span>
              <h2 className="mt-1 text-2xl sm:text-4xl font-extrabold text-midnight_text">
                Featured Courses
              </h2>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              Explore all {courses.length} courses{" "}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onPreview={setPreviewCourse}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Promotional Offer Banner */}
      <section className="py-10">
        <div className="container mx-auto lg:max-w-screen-xl px-4">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-secondary via-primary to-indigo-500 px-6 py-10 sm:px-12 sm:py-12 text-white shadow-xl">
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl space-y-2">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                  <Tag className="w-3.5 h-3.5" />
                  Limited Marketplace Offer
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold">
                  Save 20% on any course enrollment today
                </h3>
                <p className="text-sm sm:text-base text-indigo-100">
                  Copy promo code <span className="font-bold text-white">LEARN20</span>{" "}
                  and apply it on the Checkout page for an instant 20% discount
                  with lifetime access &amp; certificates.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={handleCopyCoupon}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-secondary hover:bg-indigo-50 transition shadow-md"
                >
                  {copiedCode ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      Copied LEARN20
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy Code: LEARN20
                    </>
                  )}
                </button>
                <Link
                  href="/courses"
                  className="rounded-full border border-white/40 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
                >
                  Browse Courses
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Bestselling Courses */}
      <section className="py-16 bg-slateGray">
        <div className="container mx-auto lg:max-w-screen-xl px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
                Learner Favorites
              </span>
              <h2 className="mt-1 text-2xl sm:text-4xl font-extrabold text-midnight_text">
                Bestselling Courses
              </h2>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              See top rated <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestsellerCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onPreview={setPreviewCourse}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Structured Learning Paths */}
      <section id="learning-paths" className="py-16 bg-white">
        <div className="container mx-auto lg:max-w-screen-xl px-4">
          <div className="max-w-2xl mb-10">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary mb-2">
              <Compass className="w-4 h-4" />
              Structured Career Tracks
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-midnight_text">
              Learning Paths Built for Outcomes
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Follow step-by-step multi-course roadmaps engineered to take you
              from core principles to production mastery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {learningPaths.map((path) => {
              const trackCourses = path.courseIds
                .map((id) => courses.find((c) => c.id === id))
                .filter(Boolean);
              return (
                <div
                  key={path.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-primary">
                        {path.category}
                      </span>
                      <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-primary" />
                          {path.estimatedWeeks} weeks
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5 text-primary" />
                          {trackCourses.length} courses
                        </span>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-midnight_text">
                      {path.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {path.description}
                    </p>

                    <div className="mt-4 space-y-2">
                      {trackCourses.map((c, idx) => (
                        <Link
                          key={c.id}
                          href={`/course/${c.id}`}
                          className="flex items-center justify-between rounded-xl bg-slateGray px-3.5 py-2.5 text-xs font-semibold text-midnight_text hover:bg-indigo-50 hover:text-primary transition"
                        >
                          <span className="truncate pr-3">
                            {idx + 1}. {c.title}
                          </span>
                          <span className="shrink-0 text-slate-500">
                            {c.durationHours}h
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">
                      Level: {path.level}
                    </span>
                    <Link
                      href={`/courses?category=${encodeURIComponent(
                        path.category
                      )}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                    >
                      Explore Track <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Top Instructors Showcase */}
      <section className="py-16 bg-deepSlate/40">
        <div className="container mx-auto lg:max-w-screen-xl px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                World-Class Mentors
              </span>
              <h2 className="mt-1 text-2xl sm:text-4xl font-extrabold text-midnight_text">
                Meet Our Top Instructors
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              Why learn with us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {instructors.map((inst) => (
              <Link
                key={inst.id}
                href={`/instructor/${inst.id}`}
                className="group rounded-2xl bg-white border border-slate-200/80 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={`${prefix}${inst.avatar.replace(/^\//, "")}`}
                    alt={inst.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-indigo-100"
                  />
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-midnight_text group-hover:text-primary transition truncate">
                      {inst.name}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2">
                      {inst.headline}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {inst.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-slateGray px-2.5 py-0.5 text-[11px] font-semibold text-slate-600"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-600">
                  <span className="inline-flex items-center gap-1 text-amber-600">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    {inst.rating} Rating
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="w-4 h-4 text-primary" />
                    {(inst.totalStudents / 1000).toFixed(1)}k students
                  </span>
                  <span className="text-primary group-hover:underline">
                    View Profile →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PreviewModal
        course={previewCourse}
        isOpen={Boolean(previewCourse)}
        onClose={() => setPreviewCourse(null)}
      />
    </main>
  );
}
