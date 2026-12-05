"use client";

import React from "react";
import Link from "next/link";
import {
  Heart,
  Star,
  Clock,
  Play,
  BookOpen,
  CheckCircle2,
  Sparkles,
  Globe,
} from "lucide-react";
import { instructors } from "@/data/mockData";
import { useBehavior } from "@/context/BehaviorContext";
import { getImagePrefix } from "@/utils/util";

export default function CourseCard({
  course,
  onPreview,
  highlightReason = null,
}) {
  const { wishlist, enrolledCourses, toggleWishlist, trackCoursePreview } =
    useBehavior();

  const instructor = instructors.find((i) => i.id === course.instructorId);
  const isWishlisted = wishlist.includes(course.id);
  const isEnrolled = enrolledCourses.includes(course.id);
  const prefix = getImagePrefix();
  const thumbSrc = course.thumbnail.startsWith("http")
    ? course.thumbnail
    : `${prefix}${course.thumbnail.replace(/^\//, "")}`;

  const handlePreviewClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    trackCoursePreview(course.id);
    if (onPreview) {
      onPreview(course);
    }
  };

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(course.id);
  };

  return (
    <div className="group flex flex-col justify-between rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden h-full">
      <div>
        {/* Thumbnail & Overlays */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
          <Link href={`/course/${course.id}`} className="block w-full h-full">
            <img
              src={thumbSrc}
              alt={course.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </Link>

          {/* Top Left Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {course.isBestseller && (
              <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-slate-950 shadow-sm">
                Bestseller
              </span>
            )}
            <span className="rounded-full bg-slate-900/75 backdrop-blur-sm px-2.5 py-0.5 text-[11px] font-semibold text-white">
              {course.level}
            </span>
          </div>

          {/* Top Right Wishlist Button */}
          <button
            onClick={handleWishlistClick}
            aria-label={
              isWishlisted ? "Remove from wishlist" : "Add to wishlist"
            }
            className={`absolute top-3 right-3 rounded-full p-2 backdrop-blur-sm transition shadow-sm ${
              isWishlisted
                ? "bg-rose-500 text-white"
                : "bg-white/90 text-slate-700 hover:bg-white hover:text-rose-500"
            }`}
          >
            <Heart
              className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`}
            />
          </button>

          {/* Quick Video Preview Trigger */}
          {onPreview && (
            <button
              onClick={handlePreviewClick}
              className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-midnight_text shadow-md hover:bg-primary hover:text-white transition"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Preview
            </button>
          )}
        </div>

        {/* Body */}
        <div className="p-5 pb-3">
          {highlightReason && (
            <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-primary">
              <Sparkles className="w-3 h-3 shrink-0" />
              <span>{highlightReason}</span>
            </div>
          )}

          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-primary mb-1.5">
            <span>{course.category}</span>
            <span className="inline-flex items-center gap-1 text-slate-500 font-medium">
              <Globe className="w-3 h-3" />
              {course.language}
            </span>
          </div>

          <Link href={`/course/${course.id}`}>
            <h3 className="text-base sm:text-lg font-bold text-midnight_text leading-snug line-clamp-2 group-hover:text-primary transition-colors">
              {course.title}
            </h3>
          </Link>

          <p className="mt-1.5 text-xs sm:text-sm text-slate-600 line-clamp-2">
            {course.subtitle}
          </p>

          {instructor && (
            <Link
              href={`/instructor/${instructor.id}`}
              className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-primary transition"
            >
              <img
                src={`${prefix}${instructor.avatar.replace(/^\//, "")}`}
                alt={instructor.name}
                className="w-5 h-5 rounded-full object-cover border border-slate-200"
              />
              <span>{instructor.name}</span>
            </Link>
          )}
        </div>
      </div>

      {/* Footer Meta & Pricing */}
      <div className="px-5 pb-5 pt-2">
        <div className="flex items-center justify-between text-xs text-slate-500 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-1">
            <span className="font-bold text-amber-600 text-sm">
              {course.rating}
            </span>
            <div className="flex items-center">
              {[...Array(5)].map((_, idx) => (
                <Star
                  key={idx}
                  className={`w-3.5 h-3.5 ${
                    idx < Math.round(course.rating)
                      ? "fill-amber-400 text-amber-400"
                      : "text-slate-300"
                  }`}
                />
              ))}
            </div>
            <span>({course.reviewsCount.toLocaleString()})</span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-primary" />
              {course.durationHours}h
            </span>
            <span className="inline-flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-primary" />
              {course.curriculum.reduce((sum, m) => sum + m.lessons.length, 0)}
            </span>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            {course.price === 0 ? (
              <span className="text-lg font-extrabold text-emerald-600">
                Free
              </span>
            ) : (
              <>
                <span className="text-xl font-extrabold text-midnight_text">
                  ${course.price}
                </span>
                {course.originalPrice > course.price && (
                  <span className="text-xs text-slate-400 line-through">
                    ${course.originalPrice}
                  </span>
                )}
              </>
            )}
          </div>

          {isEnrolled ? (
            <Link
              href={`/learn/${course.id}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 transition"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Continue Learning
            </Link>
          ) : (
            <Link
              href={`/course/${course.id}`}
              className="rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary hover:bg-primary hover:text-white transition"
            >
              View Course
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
