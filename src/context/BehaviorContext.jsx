"use client";

import React, { createContext, useContext, useEffect, useMemo, useRef, useState, useCallback } from "react";
import { courses, instructors, learningPaths, CATEGORIES } from "@/data/mockData";

const STORAGE_KEY = "elearn_ai_behavior_v1";
const LEARNER_ID = "default-learner";

const buildSeedState = (variant = 0) => {
  const now = Date.now();
  const min = 60 * 1000;

  if (variant === 1) {
    // Simulated Data & Cloud Persona
    return {
      searches: [
        { query: "Kubernetes", timestamp: now - 45 * min },
        { query: "SQL BigQuery", timestamp: now - 30 * min },
        { query: "Python Data Science", timestamp: now - 15 * min },
      ],
      categoryVisits: {
        "Data Science": 4,
        "Cloud & DevOps": 3,
        "AI & Machine Learning": 1,
      },
      courseViews: {
        "course-3": 3,
        "course-5": 2,
        "course-9": 2,
        "course-12": 1,
      },
      coursePreviews: {
        "course-5": 1,
        "course-3": 1,
      },
      instructorViews: {
        "inst-3": 2,
        "inst-5": 2,
      },
      wishlist: ["course-5", "course-12"],
      checkoutVisits: ["course-5"],
      enrolledCourses: ["course-9"],
      completedLessons: {
        "course-9": ["les-101", "les-102"],
      },
      bookmarks: {
        "course-9": [
          {
            id: "bm-sim-1",
            lessonId: "les-102",
            lessonTitle: "Core Mental Models in Analytical SQL",
            timestampLabel: "06:42",
            note: "Review window function partition frames before interview.",
            createdAt: now - 10 * min,
          },
        ],
      },
      quizResults: {},
      eventLog: [
        { id: "ev-s1", type: "search", label: "Search", detail: 'Searched for "Python Data Science"', timestamp: now - 15 * min },
        { id: "ev-s2", type: "category", label: "Category", detail: "Visited Data Science category", timestamp: now - 14 * min },
        { id: "ev-s3", type: "preview", label: "Preview", detail: "Previewed AWS, Docker & Kubernetes Cloud Engineering", timestamp: now - 12 * min },
        { id: "ev-s4", type: "instructor", label: "Instructor", detail: "Viewed profile of Arjun Mehta", timestamp: now - 10 * min },
        { id: "ev-s5", type: "wishlist", label: "Wishlist", detail: "Saved AWS, Docker & Kubernetes Cloud Engineering", timestamp: now - 8 * min },
        { id: "ev-s6", type: "checkout", label: "Checkout", detail: "Visited checkout for AWS, Docker & Kubernetes", timestamp: now - 5 * min },
      ],
    };
  }

  // Default Pre-seeded Rich Initial Activity (Web + AI Learner)
  return {
    searches: [
      { query: "Next.js 14", timestamp: now - 55 * min },
      { query: "RAG LLM systems", timestamp: now - 38 * min },
    ],
    categoryVisits: {
      "Web Development": 3,
      "AI & Machine Learning": 3,
      "UI/UX Design": 1,
    },
    courseViews: {
      "course-1": 1,
      "course-2": 1,
    },
    coursePreviews: {
      "course-2": 1,
    },
    instructorViews: {
      "inst-1": 1,
      "inst-2": 1,
    },
    wishlist: ["course-2"],
    checkoutVisits: [],
    enrolledCourses: ["course-11"],
    completedLessons: {
      "course-11": ["les-101", "les-102", "les-103"],
    },
    bookmarks: {
      "course-11": [
        {
          id: "bm-1",
          lessonId: "les-102",
          lessonTitle: "Core Mental Models in Prompt Patterns",
          timestampLabel: "04:15",
          note: "Great few-shot JSON schema pattern to reuse in our RAG app.",
          createdAt: now - 25 * min,
        },
      ],
    },
    quizResults: {
      "course-11": { score: 4, total: 4, passed: true, completedAt: now - 18 * min },
    },
    eventLog: [
      { id: "ev-1", type: "search", label: "Search", detail: 'Searched for "Next.js 14"', timestamp: now - 55 * min },
      { id: "ev-2", type: "category", label: "Category", detail: "Explored Web Development category", timestamp: now - 48 * min },
      { id: "ev-3", type: "search", label: "Search", detail: 'Searched for "RAG LLM systems"', timestamp: now - 38 * min },
      { id: "ev-4", type: "preview", label: "Preview", detail: "Previewed Generative AI, LLMs & Production RAG Systems", timestamp: now - 32 * min },
      { id: "ev-5", type: "instructor", label: "Instructor", detail: "Visited Dr. Elena Vance's instructor profile", timestamp: now - 27 * min },
      { id: "ev-6", type: "wishlist", label: "Wishlist", detail: "Added Generative AI, LLMs & Production RAG Systems to wishlist", timestamp: now - 20 * min },
      { id: "ev-7", type: "enroll", label: "Enrollment", detail: "Enrolled in Prompt Engineering & AI Productivity Foundations", timestamp: now - 16 * min },
      { id: "ev-8", type: "learning", label: "Learning", detail: "Completed 3 lessons & passed quiz (4/4)", timestamp: now - 12 * min },
    ],
  };
};

/** @type {React.Context<any>} */
const BehaviorContext = createContext(null);

export function BehaviorProvider({ children }) {
  const [state, setState] = useState(() => buildSeedState(0));
  const [hydrated, setHydrated] = useState(false);
  const [dbStatus, setDbStatus] = useState("connecting"); // connecting | connected | offline
  const [dbMeta, setDbMeta] = useState({ database: "neurolearn", collections: null });
  const skipNextSyncRef = useRef(false);
  const userMutatedRef = useRef(false);

  const syncBehaviorToMongo = useCallback(async (payloadState) => {
    try {
      const res = await fetch("/api/behavior", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          learnerId: LEARNER_ID,
          ...payloadState,
        }),
      });
      if (res.ok) {
        setDbStatus("connected");
      } else {
        setDbStatus("offline");
      }
    } catch {
      setDbStatus("offline");
    }
  }, []);

  useEffect(() => {
    let initialLocalState = null;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object" && Array.isArray(parsed.eventLog)) {
          initialLocalState = parsed;
          skipNextSyncRef.current = true;
          setState(parsed);
        }
      }
    } catch {
      // Ignore malformed localStorage
    } finally {
      setHydrated(true);
    }

    // Load & auto-seed MongoDB in background
    (async () => {
      try {
        const healthRes = await fetch("/api/health");
        if (!healthRes.ok) {
          setDbStatus("offline");
          return;
        }
        const healthData = await healthRes.json();
        if (!healthData.ok) {
          setDbStatus("offline");
          return;
        }

        if ((healthData.collections?.courses || 0) === 0) {
          await fetch("/api/seed", { method: "POST" });
        }

        const behRes = await fetch(`/api/behavior?learnerId=${LEARNER_ID}`);
        if (behRes.ok) {
          const behJson = await behRes.json();
          if (behJson.ok && behJson.data && !userMutatedRef.current) {
            const {
              searches,
              categoryVisits,
              courseViews,
              coursePreviews,
              instructorViews,
              wishlist,
              checkoutVisits,
              enrolledCourses,
              completedLessons,
              bookmarks,
              quizResults,
              eventLog,
            } = behJson.data;
            skipNextSyncRef.current = true;
            setState({
              searches: searches || [],
              categoryVisits: categoryVisits || {},
              courseViews: courseViews || {},
              coursePreviews: coursePreviews || {},
              instructorViews: instructorViews || {},
              wishlist: wishlist || [],
              checkoutVisits: checkoutVisits || [],
              enrolledCourses: enrolledCourses || [],
              completedLessons: completedLessons || {},
              bookmarks: bookmarks || {},
              quizResults: quizResults || {},
              eventLog: eventLog || [],
            });
          } else if (behJson.ok && !behJson.data) {
            await syncBehaviorToMongo(initialLocalState || buildSeedState(0));
          }
        }

        // Refresh health counts after seed/behavior check
        const freshHealth = await fetch("/api/health");
        if (freshHealth.ok) {
          const freshJson = await freshHealth.json();
          setDbMeta({
            database: freshJson.database || "neurolearn",
            collections: freshJson.collections || null,
          });
        }
        setDbStatus("connected");
      } catch {
        setDbStatus("offline");
      }
    })();
  }, [syncBehaviorToMongo]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }

    if (skipNextSyncRef.current) {
      skipNextSyncRef.current = false;
      return;
    }

    userMutatedRef.current = true;
    const timer = setTimeout(() => {
      syncBehaviorToMongo(state);
    }, 250);

    return () => clearTimeout(timer);
  }, [state, hydrated, syncBehaviorToMongo]);

  const appendEvent = (prev, type, label, detail) => {
    const newEvent = {
      id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type,
      label,
      detail,
      timestamp: Date.now(),
    };
    return [newEvent, ...(prev.eventLog || [])].slice(0, 40);
  };

  const trackSearch = useCallback((query) => {
    const clean = (query || "").trim();
    if (!clean) return;
    setState((prev) => ({
      ...prev,
      searches: [{ query: clean, timestamp: Date.now() }, ...(prev.searches || [])].slice(0, 25),
      eventLog: appendEvent(prev, "search", "Search", `Searched for "${clean}"`),
    }));
  }, []);

  const trackCategoryVisit = useCallback((category) => {
    if (!category || category === "All") return;
    setState((prev) => ({
      ...prev,
      categoryVisits: {
        ...prev.categoryVisits,
        [category]: (prev.categoryVisits[category] || 0) + 1,
      },
      eventLog: appendEvent(prev, "category", "Category", `Explored ${category} category`),
    }));
  }, []);

  const trackCourseView = useCallback((courseId) => {
    const course = courses.find((c) => c.id === courseId);
    if (!course) return;
    setState((prev) => ({
      ...prev,
      courseViews: {
        ...prev.courseViews,
        [courseId]: (prev.courseViews[courseId] || 0) + 1,
      },
      categoryVisits: {
        ...prev.categoryVisits,
        [course.category]: (prev.categoryVisits[course.category] || 0) + 0.5,
      },
      eventLog: appendEvent(prev, "view", "Course View", `Viewed ${course.title}`),
    }));
  }, []);

  const trackCoursePreview = useCallback((courseId) => {
    const course = courses.find((c) => c.id === courseId);
    if (!course) return;
    setState((prev) => ({
      ...prev,
      coursePreviews: {
        ...prev.coursePreviews,
        [courseId]: (prev.coursePreviews[courseId] || 0) + 1,
      },
      categoryVisits: {
        ...prev.categoryVisits,
        [course.category]: (prev.categoryVisits[course.category] || 0) + 0.5,
      },
      eventLog: appendEvent(prev, "preview", "Preview", `Watched video preview of ${course.title}`),
    }));
  }, []);

  const trackInstructorView = useCallback((instructorId) => {
    const inst = instructors.find((i) => i.id === instructorId);
    if (!inst) return;
    setState((prev) => ({
      ...prev,
      instructorViews: {
        ...prev.instructorViews,
        [instructorId]: (prev.instructorViews[instructorId] || 0) + 1,
      },
      eventLog: appendEvent(prev, "instructor", "Instructor", `Visited ${inst.name}'s profile`),
    }));
  }, []);

  const toggleWishlist = useCallback((courseId) => {
    const course = courses.find((c) => c.id === courseId);
    if (!course) return;
    setState((prev) => {
      const exists = prev.wishlist.includes(courseId);
      const nextWishlist = exists
        ? prev.wishlist.filter((id) => id !== courseId)
        : [...prev.wishlist, courseId];
      return {
        ...prev,
        wishlist: nextWishlist,
        eventLog: appendEvent(
          prev,
          "wishlist",
          "Wishlist",
          exists
            ? `Removed ${course.title} from wishlist`
            : `Added ${course.title} to wishlist`
        ),
      };
    });
  }, []);

  const visitCheckout = useCallback((courseId) => {
    const course = courses.find((c) => c.id === courseId);
    if (!course) return;
    setState((prev) => {
      const nextCheckouts = prev.checkoutVisits.includes(courseId)
        ? prev.checkoutVisits
        : [...prev.checkoutVisits, courseId];
      return {
        ...prev,
        checkoutVisits: nextCheckouts,
        eventLog: appendEvent(prev, "checkout", "Checkout", `Opened checkout for ${course.title}`),
      };
    });
  }, []);

  const enrollCourse = useCallback((courseId) => {
    const course = courses.find((c) => c.id === courseId);
    if (!course) return;
    setState((prev) => {
      const alreadyEnrolled = prev.enrolledCourses.includes(courseId);
      return {
        ...prev,
        enrolledCourses: alreadyEnrolled
          ? prev.enrolledCourses
          : [...prev.enrolledCourses, courseId],
        wishlist: prev.wishlist.filter((id) => id !== courseId),
        eventLog: appendEvent(prev, "enroll", "Enrollment", `Enrolled in ${course.title}`),
      };
    });
  }, []);

  const markLessonComplete = useCallback((courseId, lessonId, forceComplete = null) => {
    const course = courses.find((c) => c.id === courseId);
    if (!course) return;
    const allLessons = course.curriculum.flatMap((m) => m.lessons);
    const lesson = allLessons.find((l) => l.id === lessonId);

    setState((prev) => {
      const current = prev.completedLessons[courseId] || [];
      const isCurrentlyDone = current.includes(lessonId);
      const shouldBeDone = forceComplete !== null ? forceComplete : !isCurrentlyDone;
      if (shouldBeDone === isCurrentlyDone) return prev;

      const updated = shouldBeDone
        ? [...current, lessonId]
        : current.filter((id) => id !== lessonId);

      return {
        ...prev,
        completedLessons: {
          ...prev.completedLessons,
          [courseId]: updated,
        },
        eventLog: shouldBeDone
          ? appendEvent(
              prev,
              "learning",
              "Learning",
              `Completed "${lesson?.title || lessonId}" in ${course.title}`
            )
          : prev.eventLog,
      };
    });
  }, []);

  const toggleBookmark = useCallback((courseId, lessonId, noteText, timestampLabel = "02:30") => {
    const course = courses.find((c) => c.id === courseId);
    if (!course) return;
    const allLessons = course.curriculum.flatMap((m) => m.lessons);
    const lesson = allLessons.find((l) => l.id === lessonId);

    setState((prev) => {
      const courseBookmarks = prev.bookmarks[courseId] || [];
      const newBookmark = {
        id: `bm-${Date.now()}`,
        lessonId,
        lessonTitle: lesson?.title || "Lesson Note",
        timestampLabel,
        note: (noteText || "").trim() || "Key concept bookmarked for review",
        createdAt: Date.now(),
      };
      return {
        ...prev,
        bookmarks: {
          ...prev.bookmarks,
          [courseId]: [newBookmark, ...courseBookmarks],
        },
        eventLog: appendEvent(
          prev,
          "learning",
          "Bookmark",
          `Saved timestamped note in ${course.title}`
        ),
      };
    });
  }, []);

  const removeBookmark = useCallback((courseId, bookmarkId) => {
    setState((prev) => ({
      ...prev,
      bookmarks: {
        ...prev.bookmarks,
        [courseId]: (prev.bookmarks[courseId] || []).filter((b) => b.id !== bookmarkId),
      },
    }));
  }, []);

  const saveQuizResult = useCallback((courseId, score, total) => {
    const course = courses.find((c) => c.id === courseId);
    if (!course) return;
    const passed = score >= Math.ceil(total * 0.5);
    setState((prev) => ({
      ...prev,
      quizResults: {
        ...prev.quizResults,
        [courseId]: { score, total, passed, completedAt: Date.now() },
      },
      eventLog: appendEvent(
        prev,
        "learning",
        "Quiz",
        `Scored ${score}/${total} on ${course.title} quiz`
      ),
    }));
  }, []);

  const resetAndSimulateActivity = useCallback((mode = "simulate") => {
    const nextState = buildSeedState(mode === "simulate" ? 1 : 0);
    setState(nextState);
  }, []);

  const clearAllActivity = useCallback(() => {
    setState({
      searches: [],
      categoryVisits: {},
      courseViews: {},
      coursePreviews: {},
      instructorViews: {},
      wishlist: [],
      checkoutVisits: [],
      enrolledCourses: [],
      completedLessons: {},
      bookmarks: {},
      quizResults: {},
      eventLog: [
        {
          id: `ev-reset-${Date.now()}`,
          type: "system",
          label: "Reset",
          detail: "Cleared learner history — start browsing to build your AI profile",
          timestamp: Date.now(),
        },
      ],
    });
  }, []);

  // Compute real-time AI Behavioral Insights
  const analytics = useMemo(() => {
    // 1. Preferred Subject Categories
    const categoryStats = {};
    CATEGORIES.forEach((cat) => {
      categoryStats[cat.name] = {
        category: cat.name,
        score: 0,
        searches: 0,
        views: 0,
        previews: 0,
        wishlists: 0,
        enrollments: 0,
      };
    });

    // Factor in explicit category visits
    Object.entries(state.categoryVisits || {}).forEach(([cat, count]) => {
      if (categoryStats[cat]) {
        categoryStats[cat].score += Math.round(count * 8);
      }
    });

    // Factor in searches matching category or course titles/tags
    (state.searches || []).forEach(({ query }) => {
      const q = query.toLowerCase();
      courses.forEach((c) => {
        const hay = `${c.title} ${c.category} ${c.tags.join(" ")}`.toLowerCase();
        if (hay.includes(q) || q.split(" ").some((w) => w.length > 2 && hay.includes(w))) {
          if (categoryStats[c.category]) {
            categoryStats[c.category].searches += 1;
            categoryStats[c.category].score += 4;
          }
        }
      });
    });

    // Factor in course views
    Object.entries(state.courseViews || {}).forEach(([cid, count]) => {
      const c = courses.find((x) => x.id === cid);
      if (c && categoryStats[c.category]) {
        categoryStats[c.category].views += count;
        categoryStats[c.category].score += count * 10;
      }
    });

    // Factor in course previews
    Object.entries(state.coursePreviews || {}).forEach(([cid, count]) => {
      const c = courses.find((x) => x.id === cid);
      if (c && categoryStats[c.category]) {
        categoryStats[c.category].previews += count;
        categoryStats[c.category].score += count * 15;
      }
    });

    // Factor in wishlist
    (state.wishlist || []).forEach((cid) => {
      const c = courses.find((x) => x.id === cid);
      if (c && categoryStats[c.category]) {
        categoryStats[c.category].wishlists += 1;
        categoryStats[c.category].score += 22;
      }
    });

    // Factor in enrollments
    (state.enrolledCourses || []).forEach((cid) => {
      const c = courses.find((x) => x.id === cid);
      if (c && categoryStats[c.category]) {
        categoryStats[c.category].enrollments += 1;
        categoryStats[c.category].score += 30;
      }
    });

    const rankedCategories = Object.values(categoryStats).sort((a, b) => b.score - a.score);
    const totalCatScore = rankedCategories.reduce((acc, item) => acc + item.score, 0) || 1;
    const preferredCategories = rankedCategories.map((item) => ({
      ...item,
      percentage: Math.round((item.score / totalCatScore) * 100),
    }));

    // 2. Frequently Viewed Courses
    const courseInteractionIds = new Set([
      ...Object.keys(state.courseViews || {}),
      ...Object.keys(state.coursePreviews || {}),
    ]);
    const frequentlyViewedCourses = Array.from(courseInteractionIds)
      .map((cid) => {
        const course = courses.find((c) => c.id === cid);
        if (!course) return null;
        const viewCount = state.courseViews[cid] || 0;
        const previewCount = state.coursePreviews[cid] || 0;
        return {
          course,
          viewCount,
          previewCount,
          totalInteractions: viewCount + previewCount * 2,
        };
      })
      .filter(Boolean)
      .sort((a, b) => b.totalInteractions - a.totalInteractions)
      .slice(0, 6);

    // 3. Preferred Instructors
    const instScores = {};
    instructors.forEach((inst) => {
      instScores[inst.id] = {
        instructor: inst,
        score: 0,
        profileVisits: state.instructorViews[inst.id] || 0,
        courseInteractions: 0,
      };
      instScores[inst.id].score += (state.instructorViews[inst.id] || 0) * 18;
    });

    frequentlyViewedCourses.forEach(({ course, viewCount, previewCount }) => {
      if (instScores[course.instructorId]) {
        instScores[course.instructorId].courseInteractions += viewCount + previewCount;
        instScores[course.instructorId].score += viewCount * 8 + previewCount * 12;
      }
    });

    const preferredInstructors = Object.values(instScores)
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score);

    // 4. Skill-Interest Analysis (levels + topic tags)
    const levelCounts = { Beginner: 0, Intermediate: 0, Advanced: 0 };
    const tagCounts = {};
    const interactedCourses = new Set([
      ...Object.keys(state.courseViews || {}),
      ...Object.keys(state.coursePreviews || {}),
      ...(state.wishlist || []),
      ...(state.enrolledCourses || []),
    ]);

    interactedCourses.forEach((cid) => {
      const c = courses.find((x) => x.id === cid);
      if (!c) return;
      const weight =
        (state.courseViews[cid] || 0) +
        (state.coursePreviews[cid] || 0) * 2 +
        (state.wishlist.includes(cid) ? 2 : 0) +
        (state.enrolledCourses.includes(cid) ? 3 : 0);
      levelCounts[c.level] = (levelCounts[c.level] || 0) + Math.max(1, weight);
      (c.tags || []).forEach((tag) => {
        tagCounts[tag] = (tagCounts[tag] || 0) + Math.max(1, weight);
      });
    });

    const totalLevelWeight =
      Object.values(levelCounts).reduce((a, b) => a + b, 0) || 1;
    const skillLevels = Object.entries(levelCounts).map(([level, count]) => ({
      level,
      count,
      percentage: Math.round((count / totalLevelWeight) * 100),
    }));
    const topSkillTags = Object.entries(tagCounts)
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);

    // 5. Preferred Course Price Range
    const pricedCourses = Array.from(interactedCourses)
      .map((cid) => courses.find((c) => c.id === cid))
      .filter(Boolean);
    const prices = pricedCourses.map((c) => c.price);
    const minPrice = prices.length ? Math.min(...prices) : 0;
    const maxPrice = prices.length ? Math.max(...prices) : 59;
    const avgPrice = prices.length
      ? Math.round(prices.reduce((a, b) => a + b, 0) / prices.length)
      : 39;

    const priceRange = {
      min: minPrice,
      max: maxPrice,
      average: avgPrice,
      formattedRange: prices.length ? `$${minPrice} – $${maxPrice}` : "$0 – $59",
    };

    // 6. Enrollment-Interest Indicator (0%–100%)
    // Weighted intent score: Search +5%, Course View +10%, Preview +15%, Wishlist +25%, Checkout Visit +40% (capped at 100%)
    const searchCount = (state.searches || []).length;
    const totalViews = Object.values(state.courseViews || {}).reduce((a, b) => a + b, 0);
    const totalPreviews = Object.values(state.coursePreviews || {}).reduce((a, b) => a + b, 0);
    const wishlistCount = (state.wishlist || []).length;
    const checkoutCount = (state.checkoutVisits || []).length;

    const unCappedScore =
      searchCount * 5 +
      totalViews * 10 +
      totalPreviews * 15 +
      wishlistCount * 25 +
      checkoutCount * 40;
    const intentScore = Math.min(100, unCappedScore);

    let intentLabel = "Browsing";
    if (intentScore >= 75) intentLabel = "Ready to Enroll";
    else if (intentScore >= 50) intentLabel = "High Purchase Intent";
    else if (intentScore >= 25) intentLabel = "Evaluating";

    const enrollmentIndicator = {
      score: intentScore,
      label: intentLabel,
      breakdown: [
        { signal: "Searches (+5%)", count: searchCount, points: searchCount * 5 },
        { signal: "Course Views (+10%)", count: totalViews, points: totalViews * 10 },
        { signal: "Video Previews (+15%)", count: totalPreviews, points: totalPreviews * 15 },
        { signal: "Wishlist Saves (+25%)", count: wishlistCount, points: wishlistCount * 25 },
        { signal: "Checkout Visits (+40%)", count: checkoutCount, points: checkoutCount * 40 },
      ],
    };

    // 7. Personalized Course Recommendations & Suggested Skill-Development Courses
    const topCategoryNames = preferredCategories
      .filter((c) => c.score > 0)
      .slice(0, 3)
      .map((c) => c.category);
    const activeTopCats =
      topCategoryNames.length > 0
        ? topCategoryNames
        : ["Web Development", "AI & Machine Learning", "Data Science"];

    const unEnrolled = courses.filter(
      (c) => !(state.enrolledCourses || []).includes(c.id)
    );

    const scoredRecommendations = unEnrolled
      .map((course) => {
        let matchScore = course.rating * 5;
        const catRank = activeTopCats.indexOf(course.category);
        if (catRank === 0) matchScore += 45;
        else if (catRank === 1) matchScore += 30;
        else if (catRank === 2) matchScore += 18;

        if (state.wishlist.includes(course.id)) matchScore += 15;
        if (course.price <= avgPrice + 15) matchScore += 10;

        const matchingTags = (course.tags || []).filter((t) =>
          topSkillTags.some((st) => st.tag === t)
        );
        matchScore += matchingTags.length * 6;

        let reason = `Top rated in ${course.category}`;
        if (state.wishlist.includes(course.id)) {
          reason = "In your Wishlist — ready to start";
        } else if (catRank === 0) {
          reason = `Matches your #1 interest: ${course.category}`;
        } else if (matchingTags.length > 0) {
          reason = `Builds on your ${matchingTags[0]} focus`;
        }

        return { course, matchScore, reason };
      })
      .sort((a, b) => b.matchScore - a.matchScore);

    const recommendedCourses = scoredRecommendations.slice(0, 6);

    // Suggested Skill-Development Courses (next level up or complementary skill gap)
    const dominantLevel =
      [...skillLevels].sort((a, b) => b.count - a.count)[0]?.level || "Beginner";
    const nextLevelTarget =
      dominantLevel === "Beginner"
        ? "Intermediate"
        : dominantLevel === "Intermediate"
        ? "Advanced"
        : "Intermediate";

    const skillGapCourses = unEnrolled
      .filter(
        (c) =>
          c.level === nextLevelTarget ||
          !activeTopCats.slice(0, 1).includes(c.category)
      )
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 4)
      .map((course) => ({
        course,
        gapReason:
          course.level === nextLevelTarget
            ? `Step up to ${nextLevelTarget} proficiency`
            : `Broaden stack with ${course.category}`,
      }));

    // 8. Recommended Learning Paths
    const recommendedPaths = learningPaths
      .map((path) => {
        const catObj = preferredCategories.find((c) => c.category === path.category);
        const catScore = catObj ? catObj.score : 0;
        const enrolledInPath = path.courseIds.filter((id) =>
          (state.enrolledCourses || []).includes(id)
        ).length;
        const matchPercent = Math.min(
          98,
          Math.max(58, Math.round(55 + catScore * 0.45 + enrolledInPath * 10))
        );
        return {
          ...path,
          matchPercent,
          enrolledCount: enrolledInPath,
        };
      })
      .sort((a, b) => b.matchPercent - a.matchPercent);

    return {
      preferredCategories,
      frequentlyViewedCourses,
      preferredInstructors,
      skillLevels,
      topSkillTags,
      priceRange,
      enrollmentIndicator,
      recommendedCourses,
      skillGapCourses,
      recommendedPaths,
    };
  }, [state]);

  const value = {
    state,
    hydrated,
    dbStatus,
    dbMeta,
    analytics,
    wishlist: state.wishlist || [],
    enrolledCourses: state.enrolledCourses || [],
    completedLessons: state.completedLessons || {},
    bookmarks: state.bookmarks || {},
    quizResults: state.quizResults || {},
    eventLog: state.eventLog || [],
    trackSearch,
    trackCategoryVisit,
    trackCourseView,
    trackCoursePreview,
    trackInstructorView,
    toggleWishlist,
    visitCheckout,
    enrollCourse,
    markLessonComplete,
    toggleBookmark,
    removeBookmark,
    saveQuizResult,
    resetAndSimulateActivity,
    clearAllActivity,
  };

  return (
    <BehaviorContext.Provider value={value}>{children}</BehaviorContext.Provider>
  );
}

export function useBehavior() {
  const ctx = useContext(BehaviorContext);
  if (!ctx) {
    throw new Error("useBehavior must be used within a BehaviorProvider");
  }
  return ctx;
}
