"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { X, Star, Clock, PlayCircle, ArrowRight, Sparkles } from "lucide-react";
import { instructors } from "@/data/mockData";

export default function PreviewModal({ course, isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !course) return null;

  const instructor = instructors.find((i) => i.id === course.instructorId);
  const isYoutube =
    course.previewVideoUrl &&
    (course.previewVideoUrl.includes("youtube.com") ||
      course.previewVideoUrl.includes("youtu.be"));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Preview ${course.title}`}
    >
      <div
        className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-4 bg-slateGray">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary mb-1">
              <PlayCircle className="w-4 h-4" />
              Course Preview • {course.category}
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-midnight_text leading-snug">
              {course.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-slate-500 hover:bg-slate-200 hover:text-slate-900 transition"
            aria-label="Close preview modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player */}
        <div className="relative bg-black aspect-video w-full">
          {isYoutube ? (
            <iframe
              src={course.previewVideoUrl}
              title={course.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video
              key={course.id}
              src={course.previewVideoUrl}
              controls
              autoPlay
              playsInline
              className="w-full h-full object-contain"
            />
          )}
        </div>

        {/* Footer Info & CTAs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-5 bg-white">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
              {instructor && (
                <span className="font-medium text-midnight_text">
                  By {instructor.name}
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-amber-600 font-semibold">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                {course.rating}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-4 h-4 text-primary" />
                {course.durationHours}h total
              </span>
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-primary">
                {course.level}
              </span>
            </div>
            <p className="text-xs text-slate-500 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              Preview tracked in your AI Behavior Profile (+15% intent signal)
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href={`/course/${course.id}`}
              onClick={onClose}
              className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-midnight_text hover:border-primary hover:text-primary transition"
            >
              Course Details
            </Link>
            <Link
              href={`/checkout/${course.id}`}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-secondary transition shadow-sm"
            >
              {course.price === 0 ? "Enroll Free" : `Enroll $${course.price}`}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
