import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import LearnerBehavior from "@/models/LearnerBehavior";

export const dynamic = "force-dynamic";

export async function GET(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const learnerId = searchParams.get("learnerId") || "default-learner";

    const doc = await LearnerBehavior.findOne({ learnerId }).lean();
    return NextResponse.json({ ok: true, data: doc || null });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error?.message || "Failed to load behavior" },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  try {
    await connectDB();
    const body = await request.json();
    const learnerId = body.learnerId || "default-learner";

    const payload = {
      learnerId,
      searches: body.searches || [],
      categoryVisits: body.categoryVisits || {},
      courseViews: body.courseViews || {},
      coursePreviews: body.coursePreviews || {},
      instructorViews: body.instructorViews || {},
      wishlist: body.wishlist || [],
      checkoutVisits: body.checkoutVisits || [],
      enrolledCourses: body.enrolledCourses || [],
      completedLessons: body.completedLessons || {},
      bookmarks: body.bookmarks || {},
      quizResults: body.quizResults || {},
      eventLog: body.eventLog || [],
    };

    const updated = await LearnerBehavior.findOneAndUpdate(
      { learnerId },
      { $set: payload },
      { upsert: true, new: true }
    ).lean();

    return NextResponse.json({ ok: true, data: updated });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error?.message || "Failed to save behavior" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  return PUT(request);
}
