import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import Course from "@/models/Course";
import Instructor from "@/models/Instructor";
import LearnerBehavior from "@/models/LearnerBehavior";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();
    const [courseCount, instructorCount, behaviorCount] = await Promise.all([
      Course.countDocuments(),
      Instructor.countDocuments(),
      LearnerBehavior.countDocuments(),
    ]);

    return NextResponse.json({
      ok: true,
      status: "connected",
      readyState: mongoose.connection.readyState,
      database: mongoose.connection.name,
      collections: {
        courses: courseCount,
        instructors: instructorCount,
        learnerBehaviors: behaviorCount,
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        status: "disconnected",
        error: error?.message || "Failed to connect to MongoDB",
      },
      { status: 500 }
    );
  }
}
