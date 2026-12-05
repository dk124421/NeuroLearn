"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import {
  Star,
  Clock,
  Globe,
  Calendar,
  Play,
  CheckCircle2,
  Heart,
  ChevronDown,
  ChevronUp,
  PlayCircle,
  ShieldCheck,
  Award,
  Infinity as InfinityIcon,
  Users,
  BookOpen,
  ArrowLeft,
} from "lucide-react";
import { courses, instructors } from "@/data/mockData";
import { useBehavior } from "@/context/BehaviorContext";
import { getImagePrefix } from "@/utils/util";
import CourseCard from "@/components/Common/CourseCard";
import PreviewModal from "@/components/Common/PreviewModal";

export default function CourseDetailsClient({ courseId }) {
  const course = courses.find((c) => c.id === courseId) || courses[0];
  const instructor = instructors.find((i) => i.id === course.instructorId);

  const {
    wishlist,
    enrolledCourses,
    toggleWishlist,
    trackCourseView,
    trackCoursePreview,
  } = useBehavior();

  const [openModules, setOpenModules] = useState({ "mod-1": true });
  const [activeTab, setActiveTab] = useState("overview");
  const [previewCourse, setPreviewCourse] = useState(null);
  const trackedRef = useRef(false);

  useEffect(() => {
    if (!trackedRef.current && course?.id) {
      trackedRef.current = true;
      trackCourseView(course.id);
    }
  }, [course?.id, trackCourseView]);

  const isWishlisted = wishlist.includes(course.id);
  const isEnrolled = enrolledCourses.includes(course.id);
  const prefix = getImagePrefix();
  const totalLessons = course.curriculum.reduce(
    (sum, m) => sum + m.lessons.length,
    0
  );

  const relatedCourses = courses
    .filter((c) => c.id !== course.id && c.category === course.category)
    .slice(0, 3);

  const toggleModule = (modId) => {
    setOpenModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  const openCoursePreview = () => {
    trackCoursePreview(course.id);
    setPreviewCourse(course);
  };

  return (
    <main className="bg-slateGray min-h-screen pb-20">
      {/* Dark Hero Banner */}
      <section className="bg-midnight_text text-white py-12 lg:py-16">
        <div className="container mx-auto lg:max-w-screen-xl px-4">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-300 hover:text-white mb-6 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Courses
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href={`/courses?category=${encodeURIComponent(
                    course.category
                  )}`}
                  className="rounded-full bg-primary/25 border border-primary/40 px-3 py-1 text-xs font-bold text-indigo-200 hover:bg-primary/40 transition"
                >
                  {course.category}
                </Link>
                {course.isBestseller && (
                  <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-slate-950">
                    Bestseller
                  </span>
                )}
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200">
                  {course.level}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                {course.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                {course.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-5 text-sm text-slate-300 pt-1">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-amber-400">
                    {course.rating}
                  </span>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.round(course.rating)
                            ? "fill-amber-400 text-amber-400"
                            : "text-slate-600"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-slate-400">
                    ({course.reviewsCount.toLocaleString()} reviews)
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-indigo-300" />
                  {course.studentsCount.toLocaleString()} students
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-indigo-300" />
                  {course.language}
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-indigo-300" />
                  Updated {course.updatedAt}
                </span>
              </div>

              {instructor && (
                <div className="pt-2 flex items-center gap-3">
                  <img
                    src={`${prefix}${instructor.avatar.replace(/^\//, "")}`}
                    alt={instructor.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-indigo-400"
                  />
                  <div className="text-sm">
                    <span className="text-slate-400">Created by </span>
                    <Link
                      href={`/instructor/${instructor.id}`}
                      className="font-bold text-indigo-300 hover:text-white underline"
                    >
                      {instructor.name}
                    </Link>
                    <p className="text-xs text-slate-400">
                      {instructor.headline}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Sticky / Highlighted Pricing & Preview Card */}
            <div className="lg:col-span-4">
              <div className="rounded-2xl bg-white text-midnight_text shadow-2xl border border-slate-200 overflow-hidden">
                <div
                  className="relative aspect-video bg-slate-900 cursor-pointer group"
                  onClick={openCoursePreview}
                >
                  <img
                    src={`${prefix}${course.thumbnail.replace(/^\//, "")}`}
                    alt={course.title}
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-75 transition"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/25">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-primary shadow-xl group-hover:scale-110 transition">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </div>
                    <span className="mt-2 rounded-full bg-slate-950/75 px-3 py-1 text-xs font-semibold text-white">
                      Watch Video Preview
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-5">
                  <div className="flex items-baseline gap-3">
                    {course.price === 0 ? (
                      <span className="text-3xl font-extrabold text-emerald-600">
                        Free
                      </span>
                    ) : (
                      <>
                        <span className="text-3xl font-extrabold text-midnight_text">
                          ${course.price}
                        </span>
                        <span className="text-base text-slate-400 line-through">
                          ${course.originalPrice}
                        </span>
                        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                          {Math.round(
                            ((course.originalPrice - course.price) /
                              course.originalPrice) *
                              100
                          )}
                          % off
                        </span>
                      </>
                    )}
                  </div>

                  <div className="space-y-2.5">
                    {isEnrolled ? (
                      <Link
                        href={`/learn/${course.id}`}
                        className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white hover:bg-emerald-700 transition shadow-md"
                      >
                        <PlayCircle className="w-4 h-4" />
                        Go to Course Player
                      </Link>
                    ) : (
                      <Link
                        href={`/checkout/${course.id}`}
                        className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-white hover:bg-secondary transition shadow-md"
                      >
                        {course.price === 0
                          ? "Enroll for Free"
                          : "Enroll Now"}
                      </Link>
                    )}

                    <button
                      onClick={() => toggleWishlist(course.id)}
                      className={`flex w-full items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-bold transition ${
                        isWishlisted
                          ? "border-rose-200 bg-rose-50 text-rose-600"
                          : "border-slate-300 text-midnight_text hover:border-primary hover:text-primary"
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          isWishlisted ? "fill-current" : ""
                        }`}
                      />
                      {isWishlisted ? "Saved in Wishlist" : "Add to Wishlist"}
                    </button>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-2.5 text-xs text-slate-600">
                    <p className="font-bold text-midnight_text text-sm">
                      This course includes:
                    </p>
                    <div className="flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-primary shrink-0" />
                      <span>{course.durationHours} hours on-demand video</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <BookOpen className="w-4 h-4 text-primary shrink-0" />
                      <span>
                        {course.curriculum.length} modules • {totalLessons}{" "}
                        lessons + graded quiz
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <InfinityIcon className="w-4 h-4 text-primary shrink-0" />
                      <span>Full lifetime access &amp; lesson bookmarks</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Award className="w-4 h-4 text-primary shrink-0" />
                      <span>Verified Certificate of Completion</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>30-Day Money-Back Guarantee</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Tabs & Sections */}
      <div className="container mx-auto lg:max-w-screen-xl px-4 mt-10">
        <div className="lg:w-8/12 space-y-8">
          {/* Quick Section Tabs */}
          <div className="flex flex-wrap gap-2 rounded-2xl bg-white p-2 border border-slate-200 shadow-sm">
            {[
              { id: "overview", label: "What You'll Learn" },
              { id: "curriculum", label: "Curriculum" },
              { id: "instructor", label: "Instructor" },
              { id: "reviews", label: `Reviews (${course.reviews.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition ${
                  activeTab === tab.id
                    ? "bg-primary text-white shadow-sm"
                    : "text-slate-600 hover:bg-slateGray"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Outcomes + Requirements */}
          {(activeTab === "overview" || activeTab === "all") && (
            <>
              <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
                <h2 className="text-xl font-extrabold text-midnight_text mb-5">
                  What You&apos;ll Learn
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {course.outcomes.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
                <h2 className="text-xl font-extrabold text-midnight_text mb-4">
                  Requirements
                </h2>
                <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                  {course.requirements.map((req, idx) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {/* Curriculum Accordion (always visible below or when tab selected) */}
          {(activeTab === "curriculum" || activeTab === "overview") && (
            <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <h2 className="text-xl font-extrabold text-midnight_text">
                  Course Curriculum
                </h2>
                <span className="text-xs font-semibold text-slate-500">
                  {course.curriculum.length} modules • {totalLessons} lessons •{" "}
                  {course.durationHours}h total
                </span>
              </div>

              <div className="space-y-3">
                {course.curriculum.map((mod) => {
                  const isOpen = Boolean(openModules[mod.id]);
                  return (
                    <div
                      key={mod.id}
                      className="rounded-xl border border-slate-200 overflow-hidden"
                    >
                      <button
                        onClick={() => toggleModule(mod.id)}
                        className="w-full flex items-center justify-between gap-4 bg-slateGray px-5 py-4 text-left hover:bg-indigo-50/50 transition"
                      >
                        <div>
                          <h3 className="text-sm sm:text-base font-bold text-midnight_text">
                            {mod.title}
                          </h3>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {mod.lessons.length} lessons
                          </p>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="divide-y divide-slate-100 bg-white">
                          {mod.lessons.map((lesson, idx) => (
                            <div
                              key={lesson.id}
                              className="flex items-center justify-between gap-4 px-5 py-3.5 text-sm"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <PlayCircle className="w-4 h-4 text-primary shrink-0" />
                                <span className="text-slate-700 font-medium truncate">
                                  {idx + 1}. {lesson.title}
                                </span>
                              </div>
                              <div className="flex items-center gap-3 shrink-0">
                                {idx === 0 && (
                                  <button
                                    onClick={openCoursePreview}
                                    className="text-xs font-bold text-primary hover:underline"
                                  >
                                    Preview
                                  </button>
                                )}
                                <span className="text-xs font-medium text-slate-500">
                                  {lesson.duration}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Instructor Snippet */}
          {instructor &&
            (activeTab === "instructor" || activeTab === "overview") && (
              <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
                <h2 className="text-xl font-extrabold text-midnight_text mb-5">
                  Your Instructor
                </h2>
                <div className="flex flex-col sm:flex-row items-start gap-5">
                  <img
                    src={`${prefix}${instructor.avatar.replace(/^\//, "")}`}
                    alt={instructor.name}
                    className="w-20 h-20 rounded-full object-cover border-2 border-indigo-100 shrink-0"
                  />
                  <div className="space-y-2.5">
                    <div>
                      <Link
                        href={`/instructor/${instructor.id}`}
                        className="text-lg font-bold text-primary hover:underline"
                      >
                        {instructor.name}
                      </Link>
                      <p className="text-sm font-medium text-slate-500">
                        {instructor.headline}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-600">
                      <span className="inline-flex items-center gap-1 text-amber-600">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                        {instructor.rating} Instructor Rating
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-4 h-4 text-primary" />
                        {instructor.totalStudents.toLocaleString()} Students
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="w-4 h-4 text-primary" />
                        {instructor.totalCourses} Courses
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {instructor.bio}
                    </p>
                    <Link
                      href={`/instructor/${instructor.id}`}
                      className="inline-block text-xs font-bold text-primary hover:underline pt-1"
                    >
                      View full instructor profile &amp; all courses →
                    </Link>
                  </div>
                </div>
              </div>
            )}

          {/* Student Reviews */}
          {(activeTab === "reviews" || activeTab === "overview") && (
            <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-extrabold text-midnight_text mb-5">
                Student Reviews
              </h2>
              <div className="space-y-4">
                {course.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-xl bg-slateGray p-4 border border-slate-100"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-sm text-midnight_text">
                        {rev.userName}
                      </span>
                      <span className="text-xs text-slate-400">{rev.date}</span>
                    </div>
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, idx) => (
                        <Star
                          key={idx}
                          className={`w-3.5 h-3.5 ${
                            idx < rev.rating
                              ? "fill-amber-400 text-amber-400"
                              : "text-slate-300"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Related Courses */}
        {relatedCourses.length > 0 && (
          <section className="mt-14">
            <h2 className="text-2xl font-extrabold text-midnight_text mb-6">
              Related Courses in {course.category}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedCourses.map((rc) => (
                <CourseCard
                  key={rc.id}
                  course={rc}
                  onPreview={(c) => {
                    setPreviewCourse(c);
                  }}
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
