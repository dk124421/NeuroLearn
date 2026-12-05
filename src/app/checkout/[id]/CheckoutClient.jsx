"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Smartphone,
  Landmark,
  Tag,
  ShieldCheck,
  Lock,
  Sparkles,
  Clock,
  BookOpen,
  Star,
} from "lucide-react";
import { courses, instructors } from "@/data/mockData";
import { useBehavior } from "@/context/BehaviorContext";
import { getImagePrefix } from "@/utils/util";

export default function CheckoutClient({ courseId }) {
  const router = useRouter();
  const course = courses.find((c) => c.id === courseId) || courses[0];
  const instructor = instructors.find((i) => i.id === course.instructorId);
  const { enrolledCourses, visitCheckout, enrollCourse } = useBehavior();

  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card"); // card | upi | netbanking
  const [cardNumber, setCardNumber] = useState("4242 •••• •••• 4242");
  const [cardExpiry, setCardExpiry] = useState("08/29");
  const [cardCvc, setCardCvc] = useState("842");
  const [upiId, setUpiId] = useState("devendra@okaxis");
  const [bankName, setBankName] = useState("HDFC Bank");
  const [processing, setProcessing] = useState(false);

  const visitedRef = useRef(false);

  useEffect(() => {
    if (!visitedRef.current && course?.id) {
      visitedRef.current = true;
      visitCheckout(course.id);
    }
  }, [course?.id, visitCheckout]);

  const isAlreadyEnrolled = enrolledCourses.includes(course.id);
  const prefix = getImagePrefix();
  const totalLessons = course.curriculum.reduce(
    (sum, m) => sum + m.lessons.length,
    0
  );

  const subtotal = course.price;
  const discountRate = appliedPromo === "LEARN20" ? 0.2 : 0;
  const discountAmount = +(subtotal * discountRate).toFixed(2);
  const finalTotal = Math.max(0, +(subtotal - discountAmount).toFixed(2));

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (code === "LEARN20") {
      setAppliedPromo("LEARN20");
      setPromoError("");
      toast.success("Promo code LEARN20 applied! 20% off.");
    } else {
      setAppliedPromo(null);
      setPromoError('Invalid code. Try "LEARN20" for 20% off.');
    }
  };

  const handleCompleteEnrollment = () => {
    setProcessing(true);
    setTimeout(() => {
      enrollCourse(course.id);
      toast.success(`Enrolled in "${course.title}"!`);
      router.push("/my-learning");
    }, 450);
  };

  return (
    <main className="bg-slateGray min-h-screen py-10">
      <div className="container mx-auto lg:max-w-screen-xl px-4">
        <Link
          href={`/course/${course.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Course Details
        </Link>

        <div className="mb-8">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-midnight_text">
            Enrollment &amp; Checkout
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Instant lifetime access, interactive lesson notes, quiz, and
            certificate upon completion.
          </p>
        </div>

        {isAlreadyEnrolled ? (
          <div className="rounded-3xl bg-white border border-emerald-200 p-8 text-center shadow-sm max-w-xl mx-auto">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
            <h2 className="text-xl font-extrabold text-midnight_text">
              You are already enrolled in this course!
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Jump straight into the interactive video player to continue
              learning.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Link
                href={`/learn/${course.id}`}
                className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700 transition"
              >
                Open Course Player
              </Link>
              <Link
                href="/my-learning"
                className="rounded-full border border-slate-300 px-6 py-3 text-sm font-bold text-midnight_text hover:border-primary transition"
              >
                My Learning Dashboard
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Payment & Promo */}
            <div className="lg:col-span-7 space-y-6">
              {/* Course Summary Card */}
              <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row gap-5">
                <img
                  src={`${prefix}${course.thumbnail.replace(/^\//, "")}`}
                  alt={course.title}
                  className="w-full sm:w-44 h-28 rounded-xl object-cover shrink-0"
                />
                <div className="space-y-1.5 flex-1">
                  <span className="text-xs font-bold text-primary uppercase tracking-wide">
                    {course.category} • {course.level}
                  </span>
                  <h2 className="text-lg font-extrabold text-midnight_text leading-snug">
                    {course.title}
                  </h2>
                  {instructor && (
                    <p className="text-xs text-slate-500">
                      Instructor:{" "}
                      <span className="font-semibold text-midnight_text">
                        {instructor.name}
                      </span>
                    </p>
                  )}
                  <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1 font-bold text-amber-600">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {course.rating}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-primary" />
                      {course.durationHours}h
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-primary" />
                      {totalLessons} lessons
                    </span>
                  </div>
                </div>
              </div>

              {/* Payment Method Tabs */}
              <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-midnight_text">
                    Payment Method
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
                    <Lock className="w-3.5 h-3.5" />
                    Simulated Safe Checkout
                  </span>
                </div>

                {course.price === 0 ? (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-800 font-medium">
                    This course is 100% Free! No payment details are required —
                    click &ldquo;Complete Enrollment&rdquo; to start immediately.
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-3 gap-2.5">
                      {[
                        { id: "card", label: "Card", icon: CreditCard },
                        { id: "upi", label: "UPI", icon: Smartphone },
                        {
                          id: "netbanking",
                          label: "Net Banking",
                          icon: Landmark,
                        },
                      ].map((tab) => {
                        const Icon = tab.icon;
                        const active = paymentMethod === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setPaymentMethod(tab.id)}
                            className={`flex items-center justify-center gap-2 rounded-xl border py-3 px-3 text-xs sm:text-sm font-bold transition ${
                              active
                                ? "border-primary bg-indigo-50 text-primary shadow-sm"
                                : "border-slate-200 text-slate-600 hover:border-slate-300"
                            }`}
                          >
                            <Icon className="w-4 h-4 shrink-0" />
                            <span>{tab.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {paymentMethod === "card" && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1.5">
                            Cardholder Name
                          </label>
                          <input
                            type="text"
                            defaultValue="Devendra Kumar Khatik"
                            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-midnight_text focus:outline-none focus:border-primary"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1.5">
                            Card Number
                          </label>
                          <input
                            type="text"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-midnight_text focus:outline-none focus:border-primary"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-slate-600 mb-1.5">
                              Expiry Date
                            </label>
                            <input
                              type="text"
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value)}
                              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-midnight_text focus:outline-none focus:border-primary"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-600 mb-1.5">
                              CVC / CVV
                            </label>
                            <input
                              type="text"
                              value={cardCvc}
                              onChange={(e) => setCardCvc(e.target.value)}
                              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-midnight_text focus:outline-none focus:border-primary"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {paymentMethod === "upi" && (
                      <div className="space-y-3">
                        <label className="block text-xs font-bold text-slate-600">
                          Enter UPI ID (GPay, PhonePe, Paytm)
                        </label>
                        <input
                          type="text"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          placeholder="yourname@okaxis"
                          className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-midnight_text focus:outline-none focus:border-primary"
                        />
                        <p className="text-xs text-slate-500">
                          Simulated instant UPI verification for frontend demo.
                        </p>
                      </div>
                    )}

                    {paymentMethod === "netbanking" && (
                      <div className="space-y-3">
                        <label className="block text-xs font-bold text-slate-600">
                          Select Your Bank
                        </label>
                        <select
                          value={bankName}
                          onChange={(e) => setBankName(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-midnight_text focus:outline-none focus:border-primary"
                        >
                          <option>HDFC Bank</option>
                          <option>ICICI Bank</option>
                          <option>State Bank of India</option>
                          <option>Axis Bank</option>
                          <option>Chase / Citi Global</option>
                        </select>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Right: Itemized Order Summary */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-5 sticky top-24">
                <h3 className="text-lg font-extrabold text-midnight_text">
                  Order Summary
                </h3>

                {/* Promo Code Input */}
                {course.price > 0 && (
                  <div>
                    <form onSubmit={handleApplyPromo} className="flex gap-2">
                      <div className="relative flex-1">
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="Promo code (try LEARN20)"
                          className="w-full rounded-xl border border-slate-200 bg-slateGray pl-9 pr-3 py-2.5 text-sm font-medium text-midnight_text focus:outline-none focus:border-primary focus:bg-white"
                        />
                        <Tag className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      </div>
                      <button
                        type="submit"
                        className="rounded-xl bg-midnight_text px-4 py-2.5 text-xs font-bold text-white hover:bg-primary transition"
                      >
                        Apply
                      </button>
                    </form>
                    {appliedPromo && (
                      <p className="mt-1.5 text-xs font-semibold text-emerald-600 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Code {appliedPromo} applied (20% discount)
                      </p>
                    )}
                    {promoError && (
                      <p className="mt-1.5 text-xs font-semibold text-rose-500">
                        {promoError}
                      </p>
                    )}
                  </div>
                )}

                {/* Itemized Breakdown */}
                <div className="space-y-3 pt-2 border-t border-slate-100 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>Original List Price</span>
                    <span className="line-through text-slate-400">
                      ${course.originalPrice}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-700 font-medium">
                    <span>Course Subtotal</span>
                    <span>
                      {course.price === 0 ? "Free" : `$${subtotal.toFixed(2)}`}
                    </span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-semibold">
                      <span>Coupon ({appliedPromo})</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
                    <span className="text-base font-extrabold text-midnight_text">
                      Total Due
                    </span>
                    <span className="text-2xl font-extrabold text-primary">
                      {finalTotal === 0 ? "$0.00" : `$${finalTotal.toFixed(2)}`}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCompleteEnrollment}
                  disabled={processing}
                  className="w-full rounded-full bg-primary py-3.5 px-6 text-sm font-bold text-white hover:bg-secondary transition shadow-md disabled:opacity-60"
                >
                  {processing ? "Unlocking Course..." : "Complete Enrollment"}
                </button>

                <div className="space-y-2 text-xs text-slate-500 pt-1">
                  <p className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    30-day money-back guarantee on all paid courses.
                  </p>
                  <p className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-primary shrink-0" />
                    Checkout visit (+40%) &amp; enrollment are tracked in AI
                    Insights.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
