import React from "react";
import { courses } from "@/data/mockData";
import LearnPlayerClient from "./LearnPlayerClient";

export function generateStaticParams() {
  return courses.map((course) => ({
    courseId: course.id,
  }));
}

export function generateMetadata({ params }: { params: { courseId: string } }) {
  const course = courses.find((c) => c.id === params.courseId);
  return {
    title: course ? `Learn: ${course.title}` : "Course Player",
  };
}

export default function LearnCoursePage({
  params,
}: {
  params: { courseId: string };
}) {
  return <LearnPlayerClient courseId={params.courseId} />;
}
