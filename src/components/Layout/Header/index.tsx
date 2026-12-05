"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { headerData } from "../Header/Navigation/menuData";
import Logo from "./Logo";
import { useBehavior } from "@/context/BehaviorContext";
import { courses } from "@/data/mockData";
import { getImagePrefix } from "@/utils/util";
import {
  Search,
  Heart,
  Sparkles,
  GraduationCap,
  X,
  Trash2,
  ArrowRight,
  Menu,
} from "lucide-react";

const Header: React.FC = () => {
  const pathUrl = usePathname();
  const router = useRouter();
  const { wishlist, enrolledCourses, analytics, trackSearch, toggleWishlist } =
    useBehavior();

  const [navbarOpen, setNavbarOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const wishlistRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY >= 40);
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wishlistRef.current &&
        !wishlistRef.current.contains(event.target as Node)
      ) {
        setWishlistOpen(false);
      }
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node) &&
        navbarOpen
      ) {
        setNavbarOpen(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [navbarOpen]);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) {
      router.push("/courses");
      return;
    }
    trackSearch(q);
    router.push(`/courses?q=${encodeURIComponent(q)}`);
    setNavbarOpen(false);
  };

  const wishlistedCourses = courses.filter((c) => wishlist.includes(c.id));
  const prefix = getImagePrefix();

  const isActive = (href: string) => {
    if (href === "/") return pathUrl === "/";
    if (href.startsWith("/#")) return false;
    return pathUrl?.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 bg-white/95 backdrop-blur-md border-b border-slate-100 ${
        sticky ? "shadow-md py-3" : "py-4"
      }`}
    >
      <div className="container mx-auto lg:max-w-screen-xl px-4 flex items-center justify-between gap-4">
        <div className="shrink-0">
          <Logo />
        </div>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-6">
          {headerData.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className={`text-sm font-semibold whitespace-nowrap transition-colors relative py-1 ${
                isActive(item.href)
                  ? "text-primary"
                  : "text-midnight_text/80 hover:text-primary"
              }`}
            >
              {item.label === "AI Insights" ? (
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-primary" />
                  {item.label}
                </span>
              ) : (
                item.label
              )}
              {isActive(item.href) && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
              )}
            </Link>
          ))}
        </nav>

        {/* Quick Search + Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <form
            onSubmit={handleQuickSearch}
            className="hidden md:flex items-center relative w-52 lg:w-60"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Quick search..."
              aria-label="Quick search courses"
              className="w-full rounded-full border border-slate-200 bg-slateGray pl-4 pr-9 py-2 text-xs font-medium text-midnight_text placeholder:text-slate-400 focus:outline-none focus:border-primary focus:bg-white transition"
            />
            <button
              type="submit"
              aria-label="Search"
              className="absolute right-2.5 text-slate-400 hover:text-primary transition"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* AI Intent Pill */}
          <Link
            href="/ai-insights"
            title="AI Learner Intent Score"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-100 px-3 py-1.5 text-xs font-bold text-primary hover:bg-indigo-100 transition"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{analytics.enrollmentIndicator.score}%</span>
          </Link>

          {/* Wishlist Popover Trigger */}
          <div className="relative" ref={wishlistRef}>
            <button
              onClick={() => setWishlistOpen((v) => !v)}
              aria-label="Open wishlist"
              className="relative inline-flex items-center justify-center rounded-full border border-slate-200 bg-white p-2.5 text-midnight_text hover:border-primary hover:text-primary transition"
            >
              <Heart
                className={`w-4 h-4 ${
                  wishlist.length > 0 ? "fill-rose-500 text-rose-500" : ""
                }`}
              />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-rose-500 px-1 text-[11px] font-bold text-white shadow">
                  {wishlist.length}
                </span>
              )}
            </button>

            {wishlistOpen && (
              <div className="absolute right-0 mt-3 w-80 sm:w-96 rounded-2xl bg-white border border-slate-200 shadow-2xl p-4 z-50">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h4 className="font-bold text-midnight_text text-sm flex items-center gap-2">
                    <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                    Saved Wishlist ({wishlistedCourses.length})
                  </h4>
                  <button
                    onClick={() => setWishlistOpen(false)}
                    className="text-slate-400 hover:text-slate-700"
                    aria-label="Close wishlist"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {wishlistedCourses.length === 0 ? (
                  <div className="py-6 text-center text-sm text-slate-500">
                    Your wishlist is empty. Click the heart on any course to save it!
                  </div>
                ) : (
                  <div className="mt-3 max-h-72 overflow-y-auto space-y-3 pr-1">
                    {wishlistedCourses.map((c) => (
                      <div
                        key={c.id}
                        className="flex items-center gap-3 rounded-xl border border-slate-100 p-2 hover:bg-slateGray transition"
                      >
                        <img
                          src={`${prefix}${c.thumbnail.replace(/^\//, "")}`}
                          alt={c.title}
                          className="w-16 h-11 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <Link
                            href={`/course/${c.id}`}
                            onClick={() => setWishlistOpen(false)}
                            className="block text-xs font-bold text-midnight_text truncate hover:text-primary"
                          >
                            {c.title}
                          </Link>
                          <div className="mt-0.5 flex items-center gap-2 text-xs">
                            <span className="font-bold text-primary">
                              {c.price === 0 ? "Free" : `$${c.price}`}
                            </span>
                            <Link
                              href={`/checkout/${c.id}`}
                              onClick={() => setWishlistOpen(false)}
                              className="text-emerald-600 font-semibold hover:underline"
                            >
                              Enroll
                            </Link>
                          </div>
                        </div>
                        <button
                          onClick={() => toggleWishlist(c.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-500"
                          aria-label="Remove from wishlist"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href="/courses"
                    onClick={() => setWishlistOpen(false)}
                    className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
                  >
                    Browse All Courses <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/ai-insights"
                    onClick={() => setWishlistOpen(false)}
                    className="text-xs font-semibold text-slate-500 hover:text-primary"
                  >
                    AI Insights
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* My Learning CTA */}
          <Link
            href="/my-learning"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-secondary transition shadow-sm"
          >
            <GraduationCap className="w-4 h-4" />
            <span>My Learning ({enrolledCourses.length})</span>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setNavbarOpen(true)}
            className="xl:hidden p-2 rounded-lg text-midnight_text hover:bg-slate-100 transition"
            aria-label="Open mobile menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {navbarOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs xl:hidden">
          <div
            ref={mobileMenuRef}
            className="fixed top-0 right-0 h-full w-80 max-w-full bg-white shadow-2xl p-6 flex flex-col justify-between overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <Logo />
                <button
                  onClick={() => setNavbarOpen(false)}
                  className="p-2 rounded-full text-slate-500 hover:bg-slate-100"
                  aria-label="Close mobile menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleQuickSearch} className="mt-4 relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search courses..."
                  className="w-full rounded-full border border-slate-200 bg-slateGray pl-4 pr-10 py-2.5 text-sm text-midnight_text focus:outline-none focus:border-primary"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-2.5 text-primary"
                  aria-label="Submit search"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>

              <nav className="mt-6 flex flex-col space-y-1">
                {headerData.map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    onClick={() => setNavbarOpen(false)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                      isActive(item.href)
                        ? "bg-indigo-50 text-primary"
                        : "text-midnight_text hover:bg-slateGray"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-slate-100 space-y-2.5">
              <Link
                href="/ai-insights"
                onClick={() => setNavbarOpen(false)}
                className="flex items-center justify-between rounded-xl bg-indigo-50 px-4 py-3 text-xs font-bold text-primary"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  AI Intent Score
                </span>
                <span>{analytics.enrollmentIndicator.score}%</span>
              </Link>
              <Link
                href="/my-learning"
                onClick={() => setNavbarOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white"
              >
                <GraduationCap className="w-4 h-4" />
                My Learning ({enrolledCourses.length})
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
