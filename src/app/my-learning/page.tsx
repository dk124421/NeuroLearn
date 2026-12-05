"use client";

import React from "react";
import Link from "next/link";
import {
  GraduationCap,
  BookOpen,
  CheckCircle2,
  Award,
  PlayCircle,
  Heart,
  ArrowRight,
  Clock,
  Sparkles,
} from "lucide-react";
import { courses, instructors } from "@/data/mockData";
import { useBehavior } from "@/context/BehaviorContext";
import { getImagePrefix } from "@/utils/util";

export default function MyLearningPage() {
  const {
    enrolledCourses,
    completedLessons,
    quizResults,
    wishlist,
  } = useBehavior();

  const prefix = getImagePrefix();
  const enrolledList = courses.filter((c) => enrolledCourses.includes(c.id));
  const wishlistList = courses.filter(
    (c) => wishlist.includes(c.id) && !enrolledCourses.includes(c.id)
  );

  // Compute aggregate student metrics
  let totalLessonsAcrossEnrolled = 0;
  let totalCompletedAcrossEnrolled = 0;
  let certificatesEarned = 0;

  const enrichedEnrolled = enrolledList.map((course) => {
    const allLessons = course.curriculum.flatMap((m) => m.lessons);
    const doneIds = completedLessons[course.id] || [];
    const totalCount = allLessons.length;
    const doneCount = doneIds.filter((id: string) =>
      allLessons.some((l) => l.id === id)
    ).length;
    const progressPct = totalCount
      ? Math.round((doneCount / totalCount) * 100)
      : 0;
    const quizPassed = Boolean(quizResults[course.id]?.passed);
    const certUnlocked = progressPct >= 50 || quizPassed;

    totalLessonsAcrossEnrolled += totalCount;
    totalCompletedAcrossEnrolled += doneCount;
    if (certUnlocked) certificatesEarned += 1;

    const instructor = instructors.find((i) => i.id === course.instructorId);

    return {
      course,
      instructor,
      totalCount,
      doneCount,
      progressPct,
      quizPassed,
      certUnlocked,
    };
  });

  const overallProgress = totalLessonsAcrossEnrolled
    ? Math.round(
        (totalCompletedAcrossEnrolled / totalLessonsAcrossEnrolled) * 100
      )
    : 0;

  return (
    <main className="bg-slateGray min-h-screen py-10 pb-20">
      <div className="container mx-auto lg:max-w-screen-xl px-4 space-y-10">
        {/* Top Student Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-midnight_text to-secondary p-6 sm:p-10 text-white shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-200 mb-2">
                <GraduationCap className="w-4 h-4" />
                Student Learning Hub
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold">
                Welcome back, Devendra Kumar Khatik
              </h1>
              <p className="mt-1.5 text-sm text-indigo-100">
                Track your active courses, resume video lessons, take quizzes,
                and download earned certificates.
              </p>
            </div>

            <Link
              href="/courses"
              className="inline-flex items-center gap-2 self-start md:self-auto rounded-full bg-white px-5 py-2.5 text-sm font-bold text-secondary hover:bg-indigo-50 transition shadow"
            >
              Browse More Courses
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Overview Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-4">
              <div className="flex items-center gap-2 text-xs text-indigo-200 font-semibold">
                <BookOpen className="w-4 h-4" />
                Enrolled Courses
              </div>
              <p className="mt-1 text-2xl font-extrabold">
                {enrolledList.length}
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-4">
              <div className="flex items-center gap-2 text-xs text-indigo-200 font-semibold">
                <Sparkles className="w-4 h-4" />
                Overall Progress
              </div>
              <p className="mt-1 text-2xl font-extrabold">{overallProgress}%</p>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-4">
              <div className="flex items-center gap-2 text-xs text-indigo-200 font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                Completed Lessons
              </div>
              <p className="mt-1 text-2xl font-extrabold">
                {totalCompletedAcrossEnrolled} / {totalLessonsAcrossEnrolled}
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-4">
              <div className="flex items-center gap-2 text-xs text-indigo-200 font-semibold">
                <Award className="w-4 h-4" />
                Certificates Ready
              </div>
              <p className="mt-1 text-2xl font-extrabold">
                {certificatesEarned}
              </p>
            </div>
          </div>
        </div>

        {/* Enrolled Courses Grid */}
        <section>
          <h2 className="text-2xl font-extrabold text-midnight_text mb-6">
            My Enrolled Courses ({enrichedEnrolled.length})
          </h2>

          {enrichedEnrolled.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center shadow-sm">
              <GraduationCap className="w-12 h-12 text-primary mx-auto mb-3" />
              <h3 className="text-lg font-bold text-midnight_text">
                No enrolled courses yet
              </h3>
              <p className="mt-1 text-sm text-slate-500 max-w-md mx-auto">
                Explore the marketplace and enroll in a free or paid course to
                unlock interactive lessons, timestamped notes, quizzes, and
                certificates.
              </p>
              <Link
                href="/courses"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white hover:bg-secondary transition"
              >
                Explore Courses
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {enrichedEnrolled.map(
                ({
                  course,
                  instructor,
                  totalCount,
                  doneCount,
                  progressPct,
                  quizPassed,
                  certUnlocked,
                }) => (
                  <div
                    key={course.id}
                    className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-lg transition"
                  >
                    <div>
                      <div className="relative aspect-[16/9] bg-slate-100">
                        <img
                          src={`${prefix}${course.thumbnail.replace(
                            /^\//,
                            ""
                          )}`}
                          alt={course.title}
                          className="w-full h-full object-cover"
                        />
                        {certUnlocked && (
                          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1 text-[11px] font-bold text-white shadow">
                            <Award className="w-3.5 h-3.5" />
                            Certificate Unlocked
                          </span>
                        )}
                      </div>

                      <div className="p-5">
                        <span className="text-xs font-bold text-primary">
                          {course.category}
                        </span>
                        <h3 className="mt-1 text-lg font-bold text-midnight_text leading-snug line-clamp-2">
                          {course.title}
                        </h3>
                        {instructor && (
                          <p className="mt-1 text-xs text-slate-500">
                            By {instructor.name}
                          </p>
                        )}

                        <div className="mt-4">
                          <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                            <span className="text-slate-600">
                              {doneCount} of {totalCount} lessons
                            </span>
                            <span className="text-primary">{progressPct}%</span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-primary transition-all duration-300"
                              style={{ width: `${progressPct}%` }}
                            />
                          </div>
                        </div>

                        <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-primary" />
                            {course.durationHours}h total
                          </span>
                          <span>
                            Quiz:{" "}
                            <strong
                              className={
                                quizPassed
                                  ? "text-emerald-600"
                                  : "text-slate-600"
                              }
                            >
                              {quizPassed ? "Passed" : "Pending"}
                            </strong>
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="px-5 pb-5">
                      <Link
                        href={`/learn/${course.id}`}
                        className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-2.5 px-4 text-sm font-bold text-white hover:bg-secondary transition shadow-sm"
                      >
                        <PlayCircle className="w-4 h-4" />
                        {doneCount > 0 ? "Resume Course" : "Start Learning"}
                      </Link>
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </section>

        {/* Saved Wishlist Quick Enroll */}
        {wishlistList.length > 0 && (
          <section>
            <h2 className="text-xl font-extrabold text-midnight_text flex items-center gap-2 mb-5">
              <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
              Saved in Your Wishlist ({wishlistList.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {wishlistList.map((course) => (
                <div
                  key={course.id}
                  className="rounded-2xl bg-white border border-slate-200 p-4 flex items-center gap-4 shadow-sm"
                >
                  <img
                    src={`${prefix}${course.thumbnail.replace(/^\//, "")}`}
                    alt={course.title}
                    className="w-20 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/course/${course.id}`}
                      className="block text-sm font-bold text-midnight_text truncate hover:text-primary"
                    >
                      {course.title}
                    </Link>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {course.price === 0 ? "Free" : `$${course.price}`} •{" "}
                      {course.durationHours}h
                    </p>
                    <Link
                      href={`/checkout/${course.id}`}
                      className="inline-block mt-1.5 text-xs font-bold text-primary hover:underline"
                    >
                      Enroll Now →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
