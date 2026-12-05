"use client";

import React from "react";
import Link from "next/link";
import {
  Sparkles,
  Users,
  BookOpen,
  Award,
  Compass,
  Target,
  Lightbulb,
  ShieldCheck,
  Star,
  ArrowRight,
} from "lucide-react";
import { getImagePrefix } from "@/utils/util";

export default function AboutPage() {
  const prefix = getImagePrefix();

  const metrics = [
    { label: "Active Global Learners", value: "350,000+", icon: Users },
    { label: "Expert-Led Courses", value: "16+ Tracks", icon: BookOpen },
    { label: "Certificates Issued", value: "120,000+", icon: Award },
    { label: "Average Course Rating", value: "4.85 / 5", icon: Star },
  ];

  const pillars = [
    {
      title: "AI-Personalized Discovery",
      desc: "Instead of static catalogs, our real-time behavioral engine adapts course suggestions, skill-gap tracks, and price bands to match your live learning intent.",
      icon: Sparkles,
    },
    {
      title: "Project-First Curriculum",
      desc: "Every course emphasizes hands-on builds, interactive video players, timestamped study notes, and knowledge checks so concepts stick immediately.",
      icon: Target,
    },
    {
      title: "Practitioner Mentors",
      desc: "Learn directly from staff engineers, principal AI architects, design directors, and data leaders actively shipping production systems.",
      icon: Lightbulb,
    },
    {
      title: "Verified Outcomes",
      desc: "Structured career learning paths and printable completion certificates help you demonstrate verifiable mastery to hiring teams.",
      icon: ShieldCheck,
    },
  ];

  const testimonials = [
    {
      name: "Ananya Sharma",
      role: "Senior Frontend Engineer at FinScale",
      avatar: "/images/testimonial/userone.png",
      quote:
        "The AI Insights dashboard surfaced the exact Next.js and TypeScript skill gaps I needed before interviews. Best structured learning experience I have used.",
    },
    {
      name: "Rohan Verma",
      role: "Applied ML Engineer at NovaAI",
      avatar: "/images/testimonial/usertwo.png",
      quote:
        "Being able to preview lessons, bookmark video timestamps, and validate my understanding with quizzes made completing the RAG track effortless.",
    },
    {
      name: "Chloe Martin",
      role: "Product Designer at CloudCraft",
      avatar: "/images/testimonial/userthree.png",
      quote:
        "The Design Systems & Motion UI learning path bridged the gap between our Figma variables and our React engineering team.",
    },
  ];

  return (
    <main className="bg-slateGray min-h-screen pb-20">
      {/* Hero Mission */}
      <section className="bg-gradient-to-br from-midnight_text via-slate-900 to-secondary text-white py-16 lg:py-24">
        <div className="container mx-auto lg:max-w-screen-xl px-4 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-indigo-200 mb-4">
            <Compass className="w-4 h-4" />
            Our Mission
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
            Making world-class technical &amp; creative education deeply
            personalized.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
            We combine practitioner-led courses with transparent AI learner
            behavior analytics—helping every student discover the right next
            skill, learn interactively, and accelerate their career.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-secondary hover:bg-indigo-50 transition shadow-lg"
            >
              Explore Courses
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/ai-insights"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white hover:bg-white/20 transition"
            >
              <Sparkles className="w-4 h-4" />
              See AI Engine
            </Link>
          </div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section className="container mx-auto lg:max-w-screen-xl px-4 -mt-10 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {metrics.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.label}
                className="rounded-2xl bg-white border border-slate-200 p-6 shadow-md text-center"
              >
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-primary">
                  <Icon className="w-5 h-5" />
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-midnight_text">
                  {m.value}
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-500">
                  {m.label}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Core Learning Pillars */}
      <section className="container mx-auto lg:max-w-screen-xl px-4 mt-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            How We Teach
          </span>
          <h2 className="mt-1 text-2xl sm:text-4xl font-extrabold text-midnight_text">
            Four Core Learning Pillars
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="rounded-2xl bg-white border border-slate-200 p-7 shadow-sm flex items-start gap-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-midnight_text">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="container mx-auto lg:max-w-screen-xl px-4 mt-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Learner Stories
          </span>
          <h2 className="mt-1 text-2xl sm:text-4xl font-extrabold text-midnight_text">
            What Our Students Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3">
                <img
                  src={`${prefix}${t.avatar.replace(/^\//, "")}`}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover border border-slate-200"
                />
                <div>
                  <p className="text-sm font-bold text-midnight_text">
                    {t.name}
                  </p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
