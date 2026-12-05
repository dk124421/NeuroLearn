"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
} from "recharts";
import toast from "react-hot-toast";
import {
  Sparkles,
  RefreshCw,
  Trash2,
  TrendingUp,
  Eye,
  PlayCircle,
  UserCheck,
  DollarSign,
  Compass,
  Activity,
  ArrowRight,
  Layers,
  Award,
  Database,
} from "lucide-react";
import { useBehavior } from "@/context/BehaviorContext";
import { getImagePrefix } from "@/utils/util";
import CourseCard from "@/components/Common/CourseCard";
import PreviewModal from "@/components/Common/PreviewModal";

export default function AIInsightsPage() {
  const {
    analytics,
    eventLog,
    dbStatus,
    dbMeta,
    resetAndSimulateActivity,
    clearAllActivity,
  } = useBehavior();

  const [previewCourse, setPreviewCourse] = useState(null);
  const [simToggle, setSimToggle] = useState(false);

  const prefix = getImagePrefix();
  const {
    preferredCategories,
    frequentlyViewedCourses,
    preferredInstructors,
    skillLevels,
    topSkillTags,
    priceRange,
    enrollmentIndicator,
    recommendedCourses,
    skillGapCourses,
    recommendedPaths,
  } = analytics;

  const handleSimulateClick = () => {
    const nextSim = !simToggle;
    setSimToggle(nextSim);
    resetAndSimulateActivity(nextSim ? "simulate" : "default");
    toast.success(
      nextSim
        ? "Simulated new Data & Cloud learner activity!"
        : "Reset to Web & AI learner activity!"
    );
  };

  const handleClear = () => {
    clearAllActivity();
    toast("Cleared activity history. Browse courses to watch AI adapt!");
  };

  const barChartData = preferredCategories.map((c: any) => ({
    name: c.category.replace(" & ", " & "),
    shortName: c.category.split(" ")[0],
    score: c.score,
    percentage: c.percentage,
  }));

  const intentColor =
    enrollmentIndicator.score >= 75
      ? "from-emerald-500 to-teal-500"
      : enrollmentIndicator.score >= 50
      ? "from-primary to-indigo-500"
      : enrollmentIndicator.score >= 25
      ? "from-amber-500 to-orange-500"
      : "from-slate-400 to-slate-500";

  const formatTime = (ts: number) => {
    try {
      return new Date(ts).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "Just now";
    }
  };

  return (
    <main className="bg-slateGray min-h-screen py-10 pb-20">
      <div className="container mx-auto lg:max-w-screen-xl px-4 space-y-8">
        {/* Top Header */}
        <div className="rounded-3xl bg-gradient-to-br from-midnight_text via-slate-900 to-secondary p-6 sm:p-10 text-white shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-200">
                  <Sparkles className="w-3.5 h-3.5" />
                  Live AI Analytics
                </div>
                <div
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold border ${
                    dbStatus === "connected"
                      ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-200"
                      : dbStatus === "connecting"
                      ? "bg-amber-500/20 border-amber-400/40 text-amber-200"
                      : "bg-slate-500/20 border-slate-400/40 text-slate-200"
                  }`}
                >
                  <Database className="w-3.5 h-3.5" />
                  {dbStatus === "connected"
                    ? `MongoDB Connected (${dbMeta?.database || "neurolearn"})`
                    : dbStatus === "connecting"
                    ? "Connecting MongoDB..."
                    : "LocalStorage Fallback"}
                </div>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold">
                AI Learner Behavior &amp; Recommendation Dashboard
              </h1>
              <p className="text-sm sm:text-base text-slate-300">
                Real-time behavioral telemetry tracking your searches, category
                exploration, video previews, instructor visits, wishlist saves,
                and enrollment funnel.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                onClick={handleSimulateClick}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-secondary hover:bg-indigo-50 transition shadow-md"
              >
                <RefreshCw className="w-4 h-4" />
                Reset / Simulate New User Activity
              </button>
              <button
                onClick={handleClear}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 transition"
              >
                <Trash2 className="w-4 h-4" />
                Clear Log
              </button>
            </div>
          </div>
        </div>

        {/* Row 1: Enrollment-Interest Indicator + Price Range + Skill Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Enrollment-Interest Indicator */}
          <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-extrabold text-midnight_text flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Enrollment-Interest Indicator
                </h2>
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-primary">
                  {enrollmentIndicator.label}
                </span>
              </div>

              <div className="my-5">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-4xl font-extrabold text-midnight_text">
                    {enrollmentIndicator.score}%
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    Weighted Purchase Intent (Max 100%)
                  </span>
                </div>
                <div className="h-4 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${intentColor} transition-all duration-500`}
                    style={{ width: `${enrollmentIndicator.score}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-3 border-t border-slate-100">
              {enrollmentIndicator.breakdown.map((b: any) => (
                <div
                  key={b.signal}
                  className="flex items-center justify-between text-xs"
                >
                  <span className="text-slate-600">{b.signal}</span>
                  <span className="font-bold text-midnight_text">
                    {b.count}× ({b.points} pts)
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Preferred Price Range & Skill-Interest Analysis */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Price Sensitivity Card */}
            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h2 className="text-base font-extrabold text-midnight_text flex items-center gap-2 mb-4">
                  <DollarSign className="w-5 h-5 text-emerald-600" />
                  Preferred Course Price Range
                </h2>
                <div className="rounded-2xl bg-emerald-50/70 border border-emerald-100 p-4 mb-4">
                  <p className="text-xs font-semibold text-emerald-700 uppercase">
                    Observed Comfort Band
                  </p>
                  <p className="text-3xl font-extrabold text-midnight_text mt-1">
                    {priceRange.formattedRange}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center pt-2 border-t border-slate-100">
                <div>
                  <p className="text-[11px] text-slate-500">Min</p>
                  <p className="text-sm font-bold text-midnight_text">
                    ${priceRange.min}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500">Average</p>
                  <p className="text-sm font-bold text-primary">
                    ${priceRange.average}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500">Max</p>
                  <p className="text-sm font-bold text-midnight_text">
                    ${priceRange.max}
                  </p>
                </div>
              </div>
            </div>

            {/* Skill-Interest Analysis Card */}
            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
              <h2 className="text-base font-extrabold text-midnight_text flex items-center gap-2 mb-4">
                <Layers className="w-5 h-5 text-primary" />
                Skill-Interest Analysis
              </h2>

              <div className="space-y-3 mb-4">
                {skillLevels.map((lvl: any) => (
                  <div key={lvl.level}>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-slate-700">{lvl.level}</span>
                      <span className="text-primary">{lvl.percentage}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary transition-all duration-500"
                        style={{ width: `${lvl.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Top Topic Affinity Tags
              </p>
              <div className="flex flex-wrap gap-1.5">
                {topSkillTags.length === 0 ? (
                  <span className="text-xs text-slate-400">
                    Browse courses to surface topic tags
                  </span>
                ) : (
                  topSkillTags.map((t: any) => (
                    <span
                      key={t.tag}
                      className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-primary"
                    >
                      #{t.tag}
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Preferred Subject Categories Charts (Bar + Radar) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-extrabold text-midnight_text">
                  Preferred Subject Categories
                </h2>
                <p className="text-xs text-slate-500">
                  Weighted score across searches, views, previews, wishlists &amp;
                  enrollments
                </p>
              </div>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={barChartData}
                  margin={{ top: 10, right: 16, left: -10, bottom: 20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="shortName"
                    tick={{ fontSize: 12, fill: "#475569" }}
                  />
                  <YAxis tick={{ fontSize: 12, fill: "#475569" }} />
                  <Tooltip
                    formatter={(val) => [`${val} pts`, "Affinity Score"]}
                    labelFormatter={(_, payload) =>
                      payload?.[0]?.payload?.name || ""
                    }
                  />
                  <Bar
                    dataKey="score"
                    fill="#6556ff"
                    radius={[8, 8, 0, 0]}
                    maxBarSize={48}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-extrabold text-midnight_text mb-1">
              Category Interest Radar
            </h2>
            <p className="text-xs text-slate-500 mb-3">
              Relative share of attention across all 6 disciplines
            </p>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={barChartData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis
                    dataKey="shortName"
                    tick={{ fontSize: 11, fill: "#334155" }}
                  />
                  <Radar
                    name="Interest %"
                    dataKey="percentage"
                    stroke="#6556ff"
                    fill="#6556ff"
                    fillOpacity={0.35}
                  />
                  <Tooltip formatter={(val) => [`${val}%`, "Share"]} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Row 3: Frequently Viewed Courses + Preferred Instructors + Recent Event Log */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Frequently Viewed Courses */}
          <div className="lg:col-span-4 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            <h2 className="text-base font-extrabold text-midnight_text flex items-center gap-2 mb-4">
              <Eye className="w-5 h-5 text-primary" />
              Frequently Viewed Courses
            </h2>
            {frequentlyViewedCourses.length === 0 ? (
              <p className="text-sm text-slate-500 py-6 text-center">
                No courses viewed yet. Explore the catalog!
              </p>
            ) : (
              <div className="space-y-3">
                {frequentlyViewedCourses.map(
                  ({ course, viewCount, previewCount }: any) => (
                    <Link
                      key={course.id}
                      href={`/course/${course.id}`}
                      className="flex items-center gap-3 rounded-xl border border-slate-100 p-2.5 hover:bg-slateGray transition"
                    >
                      <img
                        src={`${prefix}${course.thumbnail.replace(/^\//, "")}`}
                        alt={course.title}
                        className="w-14 h-10 rounded-lg object-cover shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-midnight_text truncate">
                          {course.title}
                        </p>
                        <div className="flex items-center gap-3 mt-0.5 text-[11px] text-slate-500">
                          <span>{viewCount} views</span>
                          <span className="inline-flex items-center gap-1 text-primary font-semibold">
                            <PlayCircle className="w-3 h-3" />
                            {previewCount} previews
                          </span>
                        </div>
                      </div>
                    </Link>
                  )
                )}
              </div>
            )}
          </div>

          {/* Preferred Instructors */}
          <div className="lg:col-span-4 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            <h2 className="text-base font-extrabold text-midnight_text flex items-center gap-2 mb-4">
              <UserCheck className="w-5 h-5 text-primary" />
              Preferred Instructors
            </h2>
            {preferredInstructors.length === 0 ? (
              <p className="text-sm text-slate-500 py-6 text-center">
                Visit instructor profiles or view courses to rank mentors.
              </p>
            ) : (
              <div className="space-y-3">
                {preferredInstructors.map(
                  ({
                    instructor,
                    score,
                    profileVisits,
                    courseInteractions,
                  }: any) => (
                    <Link
                      key={instructor.id}
                      href={`/instructor/${instructor.id}`}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-3 hover:bg-slateGray transition"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={`${prefix}${instructor.avatar.replace(
                            /^\//,
                            ""
                          )}`}
                          alt={instructor.name}
                          className="w-10 h-10 rounded-full object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-midnight_text truncate">
                            {instructor.name}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate">
                            {profileVisits} profile visits •{" "}
                            {courseInteractions} course touches
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-primary shrink-0">
                        {score} pts
                      </span>
                    </Link>
                  )
                )}
              </div>
            )}
          </div>

          {/* Live Recent Tracked Event Log */}
          <div className="lg:col-span-4 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-extrabold text-midnight_text flex items-center gap-2">
                <Activity className="w-5 h-5 text-emerald-600" />
                Recent Tracked Event Log
              </h2>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Live
              </span>
            </div>

            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {eventLog.map((ev: any) => (
                <div
                  key={ev.id}
                  className="rounded-xl bg-slateGray px-3.5 py-2.5 border border-slate-100"
                >
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary border border-indigo-100">
                      {ev.label}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {formatTime(ev.timestamp)}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-snug">
                    {ev.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Row 4: Personalized Course Recommendations */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-2xl font-extrabold text-midnight_text flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-primary" />
                Personalized Course Recommendations
              </h2>
              <p className="text-sm text-slate-600">
                Top un-enrolled courses matched to your category affinity,
                tags, and price comfort band.
              </p>
            </div>
            <Link
              href="/courses"
              className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1"
            >
              Full Catalog <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendedCourses.slice(0, 6).map(({ course, reason }: any) => (
              <CourseCard
                key={course.id}
                course={course}
                highlightReason={reason}
                onPreview={setPreviewCourse}
              />
            ))}
          </div>
        </section>

        {/* Row 5: Suggested Skill-Development Courses & Recommended Learning Paths */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Skill Gap Courses */}
          <div className="lg:col-span-6 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-extrabold text-midnight_text flex items-center gap-2 mb-1">
              <Award className="w-5 h-5 text-amber-500" />
              Suggested Skill-Development Courses
            </h2>
            <p className="text-xs text-slate-500 mb-5">
              Bridge adjacent skill gaps and advance to the next proficiency
              tier
            </p>
            <div className="space-y-3">
              {skillGapCourses.map(({ course, gapReason }: any) => (
                <div
                  key={course.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-100 p-3.5 hover:bg-slateGray transition"
                >
                  <div className="min-w-0">
                    <span className="inline-block rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-700 mb-1">
                      {gapReason}
                    </span>
                    <Link
                      href={`/course/${course.id}`}
                      className="block text-sm font-bold text-midnight_text hover:text-primary truncate"
                    >
                      {course.title}
                    </Link>
                    <p className="text-xs text-slate-500">
                      {course.category} • {course.level} •{" "}
                      {course.price === 0 ? "Free" : `$${course.price}`}
                    </p>
                  </div>
                  <Link
                    href={`/checkout/${course.id}`}
                    className="shrink-0 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold text-primary hover:bg-primary hover:text-white transition text-center"
                  >
                    Enroll
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Learning Paths */}
          <div className="lg:col-span-6 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-extrabold text-midnight_text flex items-center gap-2 mb-1">
              <Compass className="w-5 h-5 text-primary" />
              Recommended Learning Paths
            </h2>
            <p className="text-xs text-slate-500 mb-5">
              Career tracks ranked by alignment with your tracked behavior
            </p>
            <div className="space-y-3">
              {recommendedPaths.map((path: any) => (
                <div
                  key={path.id}
                  className="rounded-xl border border-slate-100 p-4 hover:border-primary/40 transition"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="text-sm font-bold text-midnight_text">
                      {path.title}
                    </h3>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700 shrink-0">
                      {path.matchPercent}% Match
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2 mb-2.5">
                    {path.description}
                  </p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">
                      {path.courseIds.length} courses • {path.estimatedWeeks}{" "}
                      weeks
                    </span>
                    <Link
                      href={`/courses?category=${encodeURIComponent(
                        path.category
                      )}`}
                      className="font-bold text-primary hover:underline"
                    >
                      Explore Track →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <PreviewModal
        course={previewCourse}
        isOpen={Boolean(previewCourse)}
        onClose={() => setPreviewCourse(null)}
      />
    </main>
  );
}
