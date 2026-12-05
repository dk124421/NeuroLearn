import React from "react";
import { blogs } from "@/data/mockData";
import BlogDetailsClient from "./BlogDetailsClient";

export function generateStaticParams() {
  return blogs.map((post) => ({
    id: post.id,
  }));
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const post = blogs.find((b) => b.id === params.id);
  return {
    title: post ? `${post.title} | NeuroLearn Blog` : "Blog Article | NeuroLearn",
  };
}

export default function BlogDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  return <BlogDetailsClient blogId={params.id} />;
}
