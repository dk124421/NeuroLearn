import React from "react";
import { courses } from "@/data/mockData";
import CourseDetailsClient from "./CourseDetailsClient";

export function generateStaticParams() {
  return courses.map((course) => ({
    id: course.id,
  }));
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const course = courses.find((c) => c.id === params.id);
  return {
    title: course ? `${course.title} | NeuroLearn` : "Course Details | NeuroLearn",
  };
}

export default function CourseDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  return <CourseDetailsClient courseId={params.id} />;
}
