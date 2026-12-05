"use client";

import Link from "next/link";
import Logo from "../Header/Logo";
import { headerData } from "../Header/Navigation/menuData";
import { CATEGORIES } from "@/data/mockData";
import { MapPin, Phone, Mail, Sparkles } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-deepSlate/60 border-t border-slate-200/80 py-14">
      <div className="container mx-auto lg:max-w-screen-xl px-4">
        <div className="grid grid-cols-1 gap-y-10 gap-x-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <Logo />
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              An AI-personalized online course marketplace empowering engineers,
              data scientists, designers, and product builders with hands-on
              career tracks.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-primary shadow-sm border border-indigo-100">
              <Sparkles className="w-3.5 h-3.5" />
              Use code <span className="font-extrabold">LEARN20</span> for 20% off
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-4 text-base font-bold text-midnight_text">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {headerData.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-600 hover:text-primary transition"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-4 text-base font-bold text-midnight_text">
              Categories
            </h3>
            <ul className="space-y-2.5">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/courses?category=${encodeURIComponent(cat.name)}`}
                    className="text-sm text-slate-600 hover:text-primary transition"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="mb-4 text-base font-bold text-midnight_text">
              Contact & Support
            </h3>
            <div className="flex items-start gap-3 text-sm text-slate-600">
              <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span>925 Filbert Street, Pennsylvania 18072</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <Phone className="w-5 h-5 text-primary shrink-0" />
              <span>+1 (800) 341-4411</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <Mail className="w-5 h-5 text-primary shrink-0" />
              <span>support@neurolearn.dev</span>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-300/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 NeuroLearn. Built with React &amp; Next.js.</p>
          <div className="flex gap-6">
            <Link href="/about" className="hover:text-primary transition">
              About Platform
            </Link>
            <Link href="/ai-insights" className="hover:text-primary transition">
              AI Recommendation Engine
            </Link>
            <Link href="/blog" className="hover:text-primary transition">
              Learning Blog
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
