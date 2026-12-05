import React from "react";
import { instructors } from "@/data/mockData";
import InstructorClient from "./InstructorClient";

export function generateStaticParams() {
  return instructors.map((inst) => ({
    id: inst.id,
  }));
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const inst = instructors.find((i) => i.id === params.id);
  return {
    title: inst ? `${inst.name} | Instructor Profile` : "Instructor Profile",
  };
}

export default function InstructorProfilePage({
  params,
}: {
  params: { id: string };
}) {
  return <InstructorClient instructorId={params.id} />;
}
