"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  X,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { courses, instructors, CATEGORIES } from "@/data/mockData";
import { useBehavior } from "@/context/BehaviorContext";
import CourseCard from "@/components/Common/CourseCard";
import PreviewModal from "@/components/Common/PreviewModal";

const PAGE_SIZE = 6;

function CoursesCatalogInner() {
  const searchParams = useSearchParams();
  const { trackSearch, trackCategoryVisit } = useBehavior();

  const initialQ = searchParams.get("q") || "";
  const initialCategory = searchParams.get("category") || "All";

  const [query, setQuery] = useState(initialQ);
  const [category, setCategory] = useState(initialCategory);
  const [instructorId, setInstructorId] = useState("All");
  const [level, setLevel] = useState("All");
  const [priceType, setPriceType] = useState("All"); // All | Free | Paid
  const [maxPrice, setMaxPrice] = useState(80);
  const [durationFilter, setDurationFilter] = useState("All"); // All | short | medium | long
  const [minRating, setMinRating] = useState(0);
  const [language, setLanguage] = useState("All");
  const [sortBy, setSortBy] = useState("popular");
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [previewCourse, setPreviewCourse] = useState<any>(null);

  useEffect(() => {
    const qParam = searchParams.get("q");
    const catParam = searchParams.get("category");
    if (qParam !== null) setQuery(qParam);
    if (catParam !== null) setCategory(catParam);
    setPage(1);
  }, [searchParams]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      trackSearch(query.trim());
    }
    setPage(1);
  };

  const handleCategoryChange = (nextCat: string) => {
    setCategory(nextCat);
    if (nextCat !== "All") {
      trackCategoryVisit(nextCat);
    }
    setPage(1);
  };

  const resetFilters = () => {
    setQuery("");
    setCategory("All");
    setInstructorId("All");
    setLevel("All");
    setPriceType("All");
    setMaxPrice(80);
    setDurationFilter("All");
    setMinRating(0);
    setLanguage("All");
    setSortBy("popular");
    setPage(1);
  };

  const filteredAndSorted = useMemo(() => {
    const q = query.trim().toLowerCase();

    const filtered = courses.filter((c) => {
      if (q) {
        const inst = instructors.find((i) => i.id === c.instructorId);
        const hay = `${c.title} ${c.subtitle} ${c.category} ${c.tags.join(
          " "
        )} ${inst?.name || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (category !== "All" && c.category !== category) return false;
      if (instructorId !== "All" && c.instructorId !== instructorId)
        return false;
      if (level !== "All" && c.level !== level) return false;

      if (priceType === "Free" && c.price !== 0) return false;
      if (priceType === "Paid" && c.price === 0) return false;
      if (c.price > maxPrice) return false;

      if (durationFilter === "short" && c.durationHours >= 12) return false;
      if (
        durationFilter === "medium" &&
        (c.durationHours < 12 || c.durationHours > 24)
      )
        return false;
      if (durationFilter === "long" && c.durationHours <= 24) return false;

      if (c.rating < minRating) return false;
      if (language !== "All" && c.language !== language) return false;

      return true;
    });

    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "rated":
          return b.rating - a.rating || b.reviewsCount - a.reviewsCount;
        case "newest":
          return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "popular":
        default:
          return b.studentsCount - a.studentsCount;
      }
    });

    return sorted;
  }, [
    query,
    category,
    instructorId,
    level,
    priceType,
    maxPrice,
    durationFilter,
    minRating,
    language,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedCourses = filteredAndSorted.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const FilterPanel = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-midnight_text flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-primary" />
          Filter Courses
        </h2>
        <button
          onClick={resetFilters}
          className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Category */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
          Category
        </h3>
        <div className="space-y-1.5">
          {["All", ...CATEGORIES.map((c) => c.name)].map((cat) => (
            <label
              key={cat}
              className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer hover:text-primary"
            >
              <input
                type="radio"
                name="category"
                checked={category === cat}
                onChange={() => handleCategoryChange(cat)}
                className="accent-primary"
              />
              <span>{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Instructor */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          Instructor
        </label>
        <select
          value={instructorId}
          onChange={(e) => {
            setInstructorId(e.target.value);
            setPage(1);
          }}
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-midnight_text focus:outline-none focus:border-primary"
        >
          <option value="All">All Instructors</option>
          {instructors.map((inst) => (
            <option key={inst.id} value={inst.id}>
              {inst.name}
            </option>
          ))}
        </select>
      </div>

      {/* Skill Level */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
          Skill Level
        </h3>
        <div className="flex flex-wrap gap-2">
          {["All", "Beginner", "Intermediate", "Advanced"].map((lvl) => (
            <button
              key={lvl}
              onClick={() => {
                setLevel(lvl);
                setPage(1);
              }}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                level === lvl
                  ? "bg-primary text-white"
                  : "bg-slateGray text-slate-600 hover:bg-indigo-50"
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
          Price Type &amp; Max Budget
        </h3>
        <div className="flex gap-2 mb-3">
          {["All", "Free", "Paid"].map((pt) => (
            <button
              key={pt}
              onClick={() => {
                setPriceType(pt);
                setPage(1);
              }}
              className={`flex-1 rounded-lg py-1.5 text-xs font-semibold border transition ${
                priceType === pt
                  ? "border-primary bg-indigo-50 text-primary"
                  : "border-slate-200 text-slate-600 hover:border-slate-300"
              }`}
            >
              {pt}
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between text-xs text-slate-600 mb-1">
          <span>Max Price</span>
          <span className="font-bold text-primary">${maxPrice}</span>
        </div>
        <input
          type="range"
          min={0}
          max={80}
          step={5}
          value={maxPrice}
          onChange={(e) => {
            setMaxPrice(Number(e.target.value));
            setPage(1);
          }}
          className="w-full accent-primary cursor-pointer"
        />
      </div>

      {/* Duration */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
          Duration
        </h3>
        <select
          value={durationFilter}
          onChange={(e) => {
            setDurationFilter(e.target.value);
            setPage(1);
          }}
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-midnight_text focus:outline-none focus:border-primary"
        >
          <option value="All">Any Duration</option>
          <option value="short">Short (&lt; 12 hours)</option>
          <option value="medium">Medium (12 – 24 hours)</option>
          <option value="long">Deep Dive (24+ hours)</option>
        </select>
      </div>

      {/* Minimum Rating */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
          Minimum Rating
        </h3>
        <div className="space-y-1.5">
          {[
            { label: "All Ratings", val: 0 },
            { label: "4.5 ★ & up", val: 4.5 },
            { label: "4.8 ★ & up", val: 4.8 },
          ].map((opt) => (
            <label
              key={opt.val}
              className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer"
            >
              <input
                type="radio"
                name="minRating"
                checked={minRating === opt.val}
                onChange={() => {
                  setMinRating(opt.val);
                  setPage(1);
                }}
                className="accent-primary"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Language */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
          Language
        </h3>
        <div className="flex flex-wrap gap-2">
          {["All", "English", "Hindi", "Spanish"].map((lang) => (
            <button
              key={lang}
              onClick={() => {
                setLanguage(lang);
                setPage(1);
              }}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                language === lang
                  ? "bg-primary text-white"
                  : "bg-slateGray text-slate-600 hover:bg-indigo-50"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <main className="bg-slateGray min-h-screen py-10">
      <div className="container mx-auto lg:max-w-screen-xl px-4">
        {/* Header Banner */}
        <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-sm mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary mb-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Smart Course Catalog
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-midnight_text">
                Explore Courses
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Showing{" "}
                <span className="font-bold text-midnight_text">
                  {filteredAndSorted.length}
                </span>{" "}
                of {courses.length} courses. Every search and filter updates your
                AI Behavior Profile.
              </p>
            </div>

            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-2 w-full lg:w-[440px]"
            >
              <div className="relative flex-1">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search by keyword, topic, or instructor..."
                  className="w-full rounded-full border border-slate-200 bg-slateGray pl-10 pr-4 py-2.5 text-sm text-midnight_text focus:outline-none focus:border-primary focus:bg-white transition"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              </div>
              <button
                type="submit"
                className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-secondary transition"
              >
                Search
              </button>
            </form>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 rounded-2xl bg-white border border-slate-200/80 p-6 shadow-sm sticky top-24">
            <FilterPanel />
          </aside>

          {/* Results Area */}
          <div className="lg:col-span-9">
            {/* Top Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 bg-white rounded-2xl border border-slate-200/80 px-5 py-3.5 shadow-sm">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-midnight_text"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-primary" />
                  Filters
                </button>
                <span className="text-xs sm:text-sm text-slate-600">
                  Page <span className="font-bold">{safePage}</span> of{" "}
                  <span className="font-bold">{totalPages}</span>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="sort-select"
                  className="text-xs font-semibold text-slate-500"
                >
                  Sort by:
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setPage(1);
                  }}
                  className="rounded-xl border border-slate-200 bg-slateGray px-3 py-1.5 text-xs sm:text-sm font-semibold text-midnight_text focus:outline-none focus:border-primary"
                >
                  <option value="popular">Most Popular</option>
                  <option value="rated">Highest Rated</option>
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {paginatedCourses.length === 0 ? (
              <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center shadow-sm">
                <h3 className="text-lg font-bold text-midnight_text">
                  No courses match your current filters
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Try widening your price slider, switching language, or clearing
                  filters.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white hover:bg-secondary transition"
                >
                  <RotateCcw className="w-4 h-4" />
                  Clear All Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {paginatedCourses.map((course) => (
                    <CourseCard
                      key={course.id}
                      course={course}
                      onPreview={setPreviewCourse}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-10 flex items-center justify-center gap-2">
                    <button
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={safePage === 1}
                      className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-midnight_text disabled:opacity-40 hover:border-primary transition"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Prev
                    </button>

                    {Array.from({ length: totalPages }).map((_, i) => {
                      const pNum = i + 1;
                      return (
                        <button
                          key={pNum}
                          onClick={() => setPage(pNum)}
                          className={`h-9 w-9 rounded-full text-xs font-bold transition ${
                            safePage === pNum
                              ? "bg-primary text-white shadow-sm"
                              : "bg-white border border-slate-200 text-slate-600 hover:border-primary"
                          }`}
                        >
                          {pNum}
                        </button>
                      );
                    })}

                    <button
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      disabled={safePage === totalPages}
                      className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-midnight_text disabled:opacity-40 hover:border-primary transition"
                    >
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs lg:hidden">
          <div className="fixed top-0 left-0 h-full w-80 max-w-full bg-white p-6 overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
              <span className="font-bold text-midnight_text">Filters</span>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1.5 rounded-full hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterPanel />
          </div>
        </div>
      )}

      <PreviewModal
        course={previewCourse}
        isOpen={Boolean(previewCourse)}
        onClose={() => setPreviewCourse(null)}
      />
    </main>
  );
}

export default function CoursesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slateGray flex items-center justify-center text-sm font-semibold text-slate-500">
          Loading course catalog...
        </div>
      }
    >
      <CoursesCatalogInner />
    </Suspense>
  );
}
