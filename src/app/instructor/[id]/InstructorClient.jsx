"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Star, Users, BookOpen, ArrowLeft, Award } from "lucide-react";
import { courses, instructors } from "@/data/mockData";
import { useBehavior } from "@/context/BehaviorContext";
import { getImagePrefix } from "@/utils/util";
import CourseCard from "@/components/Common/CourseCard";
import PreviewModal from "@/components/Common/PreviewModal";

export default function InstructorClient({ instructorId }) {
  const instructor =
    instructors.find((i) => i.id === instructorId) || instructors[0];
  const { trackInstructorView } = useBehavior();
  const [previewCourse, setPreviewCourse] = useState(null);
  const trackedRef = useRef(false);

  useEffect(() => {
    if (!trackedRef.current && instructor?.id) {
      trackedRef.current = true;
      trackInstructorView(instructor.id);
    }
  }, [instructor?.id, trackInstructorView]);

  const instructorCourses = courses.filter(
    (c) => c.instructorId === instructor.id
  );
  const prefix = getImagePrefix();

  return (
    <main className="bg-slateGray min-h-screen pb-20">
      {/* Instructor Banner */}
      <section className="bg-gradient-to-br from-midnight_text via-slate-900 to-secondary text-white py-14">
        <div className="container mx-auto lg:max-w-screen-xl px-4">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-300 hover:text-white mb-6 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Courses
          </Link>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
            <img
              src={`${prefix}${instructor.avatar.replace(/^\//, "")}`}
              alt={instructor.name}
              className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-indigo-400/50 shadow-xl shrink-0"
            />
            <div className="space-y-4 max-w-3xl">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-200 mb-2">
                  <Award className="w-3.5 h-3.5" />
                  Verified Marketplace Instructor
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold">
                  {instructor.name}
                </h1>
                <p className="mt-1 text-base text-indigo-200 font-medium">
                  {instructor.headline}
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {instructor.bio}
              </p>

              <div className="flex flex-wrap gap-2">
                {instructor.expertise.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-6 pt-2 text-sm font-semibold">
                <span className="inline-flex items-center gap-2 text-amber-400">
                  <Star className="w-4 h-4 fill-amber-400" />
                  {instructor.rating} Average Rating
                </span>
                <span className="inline-flex items-center gap-2 text-slate-200">
                  <Users className="w-4 h-4 text-indigo-300" />
                  {instructor.totalStudents.toLocaleString()} Total Students
                </span>
                <span className="inline-flex items-center gap-2 text-slate-200">
                  <BookOpen className="w-4 h-4 text-indigo-300" />
                  {instructorCourses.length} Published Courses
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instructor Courses Grid */}
      <section className="container mx-auto lg:max-w-screen-xl px-4 mt-12">
        <h2 className="text-2xl font-extrabold text-midnight_text mb-6">
          Courses by {instructor.name} ({instructorCourses.length})
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {instructorCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onPreview={setPreviewCourse}
            />
          ))}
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
