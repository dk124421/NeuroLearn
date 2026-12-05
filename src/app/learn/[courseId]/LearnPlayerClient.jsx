"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  PanelRightClose,
  PanelRightOpen,
  Bookmark,
  Trash2,
  Award,
  HelpCircle,
  PlayCircle,
  Printer,
  Download,
  X,
  ChevronDown,
  ChevronUp,
  Clock,
} from "lucide-react";
import { courses, instructors } from "@/data/mockData";
import { useBehavior } from "@/context/BehaviorContext";

function formatSeconds(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

export default function LearnPlayerClient({ courseId }) {
  const course = courses.find((c) => c.id === courseId) || courses[0];
  const instructor = instructors.find((i) => i.id === course.instructorId);

  const {
    completedLessons,
    bookmarks,
    quizResults,
    markLessonComplete,
    toggleBookmark,
    removeBookmark,
    saveQuizResult,
    enrollCourse,
    enrolledCourses,
  } = useBehavior();

  const allLessons = useMemo(
    () =>
      course.curriculum.flatMap((mod) =>
        mod.lessons.map((l) => ({ ...l, moduleTitle: mod.title }))
      ),
    [course]
  );

  const [activeLessonId, setActiveLessonId] = useState(
    allLessons[0]?.id || "les-101"
  );
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [openModules, setOpenModules] = useState(() => {
    const initial = {};
    course.curriculum.forEach((m) => {
      initial[m.id] = true;
    });
    return initial;
  });
  const [activeTab, setActiveTab] = useState("bookmarks"); // bookmarks | quiz
  const [noteInput, setNoteInput] = useState("");
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [certModalOpen, setCertModalOpen] = useState(false);

  const videoRef = useRef(null);

  const activeLesson =
    allLessons.find((l) => l.id === activeLessonId) || allLessons[0];
  const doneIds = completedLessons[course.id] || [];
  const courseBookmarks = bookmarks[course.id] || [];
  const savedQuiz = quizResults[course.id];

  const completedCount = doneIds.filter((id) =>
    allLessons.some((l) => l.id === id)
  ).length;
  const progressPct = allLessons.length
    ? Math.round((completedCount / allLessons.length) * 100)
    : 0;
  const isCertificateUnlocked =
    progressPct >= 50 || Boolean(savedQuiz?.passed);

  const isEnrolled = enrolledCourses.includes(course.id);

  const handleSaveBookmark = (e) => {
    e.preventDefault();
    if (!noteInput.trim()) {
      toast.error("Write a quick note before saving a bookmark.");
      return;
    }
    const currentSec = videoRef.current?.currentTime || 95;
    const timestampLabel = formatSeconds(currentSec);
    toggleBookmark(course.id, activeLesson.id, noteInput, timestampLabel);
    setNoteInput("");
    toast.success(`Saved bookmark at ${timestampLabel}`);
  };

  const handleQuizSubmit = (e) => {
    e.preventDefault();
    let score = 0;
    course.quiz.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) {
        score += 1;
      }
    });
    saveQuizResult(course.id, score, course.quiz.length);
    setQuizSubmitted(true);
    if (score >= Math.ceil(course.quiz.length * 0.5)) {
      toast.success(
        `Quiz passed (${score}/${course.quiz.length})! Certificate unlocked!`
      );
    } else {
      toast(
        `Scored ${score}/${course.quiz.length}. Score at least 2/${course.quiz.length} to unlock the certificate.`
      );
    }
  };

  const handleDownloadCertificate = () => {
    const certHtml = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<title>Certificate - ${course.title}</title>
<style>
  body { font-family: system-ui, sans-serif; background: #f8fafc; padding: 48px; }
  .cert { max-width: 820px; margin: 0 auto; background: #fff; border: 10px solid #6556ff; padding: 56px; text-align: center; border-radius: 16px; }
  h1 { color: #222c44; font-size: 34px; margin-bottom: 8px; }
  h2 { color: #6556ff; font-size: 28px; margin: 20px 0; }
  p { color: #475569; font-size: 16px; }
  .meta { margin-top: 36px; display: flex; justify-content: space-between; border-top: 1px solid #e2e8f0; padding-top: 20px; font-size: 14px; color: #334155; }
</style>
</head>
<body>
  <div class="cert">
    <p style="text-transform:uppercase;letter-spacing:2px;font-weight:700;color:#6556ff;">NeuroLearn • Certificate of Completion</p>
    <h1>Devendra Kumar Khatik</h1>
    <p>has successfully completed the online course</p>
    <h2>${course.title}</h2>
    <p>Instructed by ${instructor?.name || "NeuroLearn Faculty"} • ${course.durationHours} Hours</p>
    <div class="meta">
      <span>Issued: ${new Date().toLocaleDateString()}</span>
      <span>Credential ID: NLRN-${course.id.toUpperCase()}-2026</span>
    </div>
  </div>
</body>
</html>`;
    const blob = new Blob([certHtml], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Certificate-${course.id}.html`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Certificate downloaded!");
  };

  return (
    <main className="bg-slateGray min-h-screen pb-16">
      {/* Top Player Bar */}
      <div className="bg-midnight_text text-white border-b border-slate-800">
        <div className="container mx-auto lg:max-w-screen-xl px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/my-learning"
              className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-white/20 transition shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              My Learning
            </Link>
            <h1 className="text-sm sm:text-base font-bold truncate">
              {course.title}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {!isEnrolled && (
              <button
                onClick={() => {
                  enrollCourse(course.id);
                  toast.success("Course added to My Learning!");
                }}
                className="rounded-full bg-primary px-3.5 py-1.5 text-xs font-bold text-white"
              >
                Enroll Free Demo
              </button>
            )}

            <div className="hidden sm:flex items-center gap-2 text-xs font-semibold bg-white/10 px-3 py-1.5 rounded-full">
              <span>Progress: {progressPct}%</span>
            </div>

            <button
              onClick={() => setCertModalOpen(true)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                isCertificateUnlocked
                  ? "bg-emerald-500 text-white hover:bg-emerald-600"
                  : "bg-white/10 text-slate-300 hover:bg-white/20"
              }`}
            >
              <Award className="w-4 h-4" />
              {isCertificateUnlocked ? "View Certificate" : "Certificate"}
            </button>

            <button
              onClick={() => setSidebarOpen((v) => !v)}
              className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-white/20 transition"
              aria-label="Toggle curriculum sidebar"
            >
              {sidebarOpen ? (
                <>
                  <PanelRightClose className="w-4 h-4" />
                  <span className="hidden md:inline">Hide Lessons</span>
                </>
              ) : (
                <>
                  <PanelRightOpen className="w-4 h-4" />
                  <span className="hidden md:inline">Show Lessons</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Split Layout */}
      <div className="container mx-auto lg:max-w-screen-xl px-4 mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Video & Tabs Column */}
          <div
            className={`${
              sidebarOpen ? "lg:col-span-8" : "lg:col-span-12"
            } space-y-6`}
          >
            {/* Video Player Card */}
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm">
              <div className="bg-black aspect-video w-full">
                <video
                  ref={videoRef}
                  key={activeLesson.id}
                  src={activeLesson.videoUrl}
                  controls
                  playsInline
                  onEnded={() =>
                    markLessonComplete(course.id, activeLesson.id, true)
                  }
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-100">
                <div>
                  <p className="text-xs font-bold text-primary uppercase tracking-wider">
                    {activeLesson.moduleTitle}
                  </p>
                  <h2 className="text-lg sm:text-xl font-extrabold text-midnight_text mt-0.5">
                    {activeLesson.title}
                  </h2>
                </div>

                <button
                  onClick={() =>
                    markLessonComplete(course.id, activeLesson.id)
                  }
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold transition shrink-0 ${
                    doneIds.includes(activeLesson.id)
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-primary text-white hover:bg-secondary"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {doneIds.includes(activeLesson.id)
                    ? "Lesson Completed"
                    : "Mark Complete"}
                </button>
              </div>
            </div>

            {/* Bookmarks & Quiz Tabs */}
            <div className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
              <div className="flex border-b border-slate-100 bg-slateGray px-4 pt-3 gap-2">
                <button
                  onClick={() => setActiveTab("bookmarks")}
                  className={`inline-flex items-center gap-2 rounded-t-xl px-5 py-3 text-xs sm:text-sm font-bold transition ${
                    activeTab === "bookmarks"
                      ? "bg-white text-primary border-t border-x border-slate-200"
                      : "text-slate-600 hover:text-midnight_text"
                  }`}
                >
                  <Bookmark className="w-4 h-4" />
                  Bookmarks &amp; Notes ({courseBookmarks.length})
                </button>
                <button
                  onClick={() => setActiveTab("quiz")}
                  className={`inline-flex items-center gap-2 rounded-t-xl px-5 py-3 text-xs sm:text-sm font-bold transition ${
                    activeTab === "quiz"
                      ? "bg-white text-primary border-t border-x border-slate-200"
                      : "text-slate-600 hover:text-midnight_text"
                  }`}
                >
                  <HelpCircle className="w-4 h-4" />
                  Course Quiz ({course.quiz.length} Qs)
                </button>
              </div>

              <div className="p-6">
                {activeTab === "bookmarks" ? (
                  <div className="space-y-6">
                    <form
                      onSubmit={handleSaveBookmark}
                      className="flex flex-col sm:flex-row gap-3"
                    >
                      <input
                        type="text"
                        value={noteInput}
                        onChange={(e) => setNoteInput(e.target.value)}
                        placeholder={`Add timestamped note for "${activeLesson.title}"...`}
                        className="flex-1 rounded-xl border border-slate-200 bg-slateGray px-4 py-2.5 text-sm text-midnight_text focus:outline-none focus:border-primary focus:bg-white"
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-secondary transition shrink-0"
                      >
                        <Bookmark className="w-4 h-4" />
                        Save Bookmark
                      </button>
                    </form>

                    {courseBookmarks.length === 0 ? (
                      <p className="text-sm text-slate-500 text-center py-4">
                        No bookmarks saved yet for this course. Capture key
                        moments above!
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {courseBookmarks.map((bm) => (
                          <div
                            key={bm.id}
                            className="flex items-start justify-between gap-4 rounded-xl bg-slateGray p-4 border border-slate-100"
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="rounded-md bg-primary px-2 py-0.5 text-[11px] font-bold text-white">
                                  {bm.timestampLabel}
                                </span>
                                <button
                                  onClick={() => setActiveLessonId(bm.lessonId)}
                                  className="text-xs font-bold text-primary hover:underline text-left"
                                >
                                  {bm.lessonTitle}
                                </button>
                              </div>
                              <p className="text-sm text-slate-700">
                                {bm.note}
                              </p>
                            </div>
                            <button
                              onClick={() => removeBookmark(course.id, bm.id)}
                              className="p-1.5 text-slate-400 hover:text-rose-500 transition"
                              aria-label="Delete bookmark"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-base font-extrabold text-midnight_text">
                          Final Knowledge Assessment
                        </h3>
                        <p className="text-xs text-slate-500">
                          Answer 4 questions (pass with 50%+) to unlock your
                          verified completion certificate.
                        </p>
                      </div>
                      {savedQuiz && (
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            savedQuiz.passed
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          Last Score: {savedQuiz.score}/{savedQuiz.total}
                        </span>
                      )}
                    </div>

                    <form onSubmit={handleQuizSubmit} className="space-y-5">
                      {course.quiz.map((q, qIdx) => (
                        <div
                          key={q.id}
                          className="rounded-xl border border-slate-200 p-4 space-y-3"
                        >
                          <p className="text-sm font-bold text-midnight_text">
                            {qIdx + 1}. {q.question}
                          </p>
                          <div className="space-y-2">
                            {q.options.map((opt, optIdx) => {
                              const selected = quizAnswers[q.id] === optIdx;
                              const showResult = quizSubmitted;
                              const isCorrect = optIdx === q.correctIndex;
                              let borderCls =
                                "border-slate-200 hover:border-primary";
                              if (showResult && isCorrect) {
                                borderCls =
                                  "border-emerald-500 bg-emerald-50 text-emerald-900";
                              } else if (showResult && selected && !isCorrect) {
                                borderCls =
                                  "border-rose-400 bg-rose-50 text-rose-900";
                              } else if (selected) {
                                borderCls =
                                  "border-primary bg-indigo-50 text-primary";
                              }

                              return (
                                <label
                                  key={optIdx}
                                  className={`flex items-center gap-3 rounded-xl border px-4 py-2.5 text-xs sm:text-sm cursor-pointer transition ${borderCls}`}
                                >
                                  <input
                                    type="radio"
                                    name={q.id}
                                    checked={selected}
                                    onChange={() =>
                                      setQuizAnswers((prev) => ({
                                        ...prev,
                                        [q.id]: optIdx,
                                      }))
                                    }
                                    className="accent-primary"
                                  />
                                  <span>{opt}</span>
                                </label>
                              );
                            })}
                          </div>
                        </div>
                      ))}

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="submit"
                          className="rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white hover:bg-secondary transition shadow-sm"
                        >
                          Submit Quiz Answers
                        </button>
                        {isCertificateUnlocked && (
                          <button
                            type="button"
                            onClick={() => setCertModalOpen(true)}
                            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 transition"
                          >
                            <Award className="w-4 h-4" />
                            Preview Certificate
                          </button>
                        )}
                      </div>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Collapsible Lesson Navigation Sidebar */}
          {sidebarOpen && (
            <aside className="lg:col-span-4 rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden sticky top-20">
              <div className="p-4 border-b border-slate-100 bg-slateGray">
                <div className="flex items-center justify-between text-xs font-bold text-midnight_text mb-2">
                  <span>Course Content</span>
                  <span className="text-primary">
                    {completedCount}/{allLessons.length} completed
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              <div className="max-h-[600px] overflow-y-auto divide-y divide-slate-100">
                {course.curriculum.map((mod) => {
                  const isOpen = Boolean(openModules[mod.id]);
                  return (
                    <div key={mod.id}>
                      <button
                        onClick={() =>
                          setOpenModules((prev) => ({
                            ...prev,
                            [mod.id]: !prev[mod.id],
                          }))
                        }
                        className="w-full flex items-center justify-between gap-2 px-4 py-3 text-left bg-white hover:bg-slateGray transition"
                      >
                        <span className="text-xs font-bold text-midnight_text">
                          {mod.title}
                        </span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="bg-slateGray/50 divide-y divide-slate-100">
                          {mod.lessons.map((lesson) => {
                            const isActive = lesson.id === activeLesson.id;
                            const isDone = doneIds.includes(lesson.id);
                            return (
                              <div
                                key={lesson.id}
                                className={`flex items-start gap-3 px-4 py-3 text-xs transition ${
                                  isActive
                                    ? "bg-indigo-50 border-l-4 border-primary"
                                    : "hover:bg-slateGray"
                                }`}
                              >
                                <button
                                  onClick={() =>
                                    markLessonComplete(course.id, lesson.id)
                                  }
                                  className="mt-0.5 shrink-0 text-primary"
                                  aria-label="Toggle lesson completion"
                                >
                                  {isDone ? (
                                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                                  ) : (
                                    <Circle className="w-4 h-4 text-slate-400" />
                                  )}
                                </button>
                                <button
                                  onClick={() => setActiveLessonId(lesson.id)}
                                  className="flex-1 text-left"
                                >
                                  <p
                                    className={`font-semibold leading-snug ${
                                      isActive
                                        ? "text-primary"
                                        : "text-midnight_text"
                                    }`}
                                  >
                                    {lesson.title}
                                  </p>
                                  <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 mt-0.5">
                                    <PlayCircle className="w-3 h-3" />
                                    {lesson.duration}
                                  </span>
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </aside>
          )}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      {certModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
          onClick={() => setCertModalOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl bg-white p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setCertModalOpen(false)}
              className="no-print absolute top-4 right-4 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              aria-label="Close certificate"
            >
              <X className="w-5 h-5" />
            </button>

            {!isCertificateUnlocked ? (
              <div className="py-10 text-center space-y-4">
                <Award className="w-14 h-14 text-amber-500 mx-auto" />
                <h3 className="text-xl font-extrabold text-midnight_text">
                  Certificate Almost Unlocked!
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Complete at least <strong>50%</strong> of lessons (currently{" "}
                  <strong>{progressPct}%</strong>) or pass the{" "}
                  <strong>Course Quiz</strong> to unlock your official
                  certificate.
                </p>
                <button
                  onClick={() => {
                    setCertModalOpen(false);
                    setActiveTab("quiz");
                  }}
                  className="rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white hover:bg-secondary transition"
                >
                  Take Course Quiz Now
                </button>
              </div>
            ) : (
              <div>
                <div className="rounded-2xl border-8 border-double border-primary/80 bg-gradient-to-br from-white via-slateGray to-indigo-50/40 p-6 sm:p-10 text-center space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-primary">
                    <Award className="w-4 h-4" />
                    NeuroLearn • Certificate of Completion
                  </div>

                  <p className="text-xs uppercase tracking-widest text-slate-500 pt-2">
                    This certifies that
                  </p>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-midnight_text tracking-tight">
                    Devendra Kumar Khatik
                  </h2>
                  <p className="text-sm text-slate-600">
                    has successfully fulfilled all curriculum and assessment
                    requirements for
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold text-primary">
                    {course.title}
                  </h3>

                  <div className="flex flex-wrap justify-center gap-6 text-xs text-slate-500 pt-2">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-primary" />
                      {course.durationHours} Hours Completed
                    </span>
                    <span>Level: {course.level}</span>
                    <span>
                      Quiz Score:{" "}
                      {savedQuiz
                        ? `${savedQuiz.score}/${savedQuiz.total}`
                        : "Verified"}
                    </span>
                  </div>

                  <div className="mt-6 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
                    <div className="text-center sm:text-left">
                      <p className="font-bold text-midnight_text">
                        {instructor?.name || "NeuroLearn Faculty"}
                      </p>
                      <p className="text-slate-400">Lead Course Instructor</p>
                    </div>
                    <div className="text-center">
                      <p className="font-mono font-bold text-midnight_text">
                        ID: NLRN-{course.id.toUpperCase()}-2026
                      </p>
                      <p className="text-slate-400">
                        Issued {new Date().toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="no-print mt-6 flex flex-wrap justify-end gap-3">
                  <button
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-xs sm:text-sm font-bold text-midnight_text hover:border-primary transition"
                  >
                    <Printer className="w-4 h-4" />
                    Print Certificate
                  </button>
                  <button
                    onClick={handleDownloadCertificate}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-secondary transition"
                  >
                    <Download className="w-4 h-4" />
                    Download Certificate
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
