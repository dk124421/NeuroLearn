import React from "react";
import { courses } from "@/data/mockData";
import CheckoutClient from "./CheckoutClient";

export function generateStaticParams() {
  return courses.map((course) => ({
    id: course.id,
  }));
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const course = courses.find((c) => c.id === params.id);
  return {
    title: course ? `Checkout: ${course.title}` : "Enrollment & Checkout",
  };
}

export default function CheckoutPage({ params }: { params: { id: string } }) {
  return <CheckoutClient courseId={params.id} />;
}
