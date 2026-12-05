import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Course from "@/models/Course";
import { seedCatalogToMongo } from "@/lib/seedCatalog";

export const dynamic = "force-dynamic";

export async function GET(request) {
  try {
    await connectDB();
    const count = await Course.countDocuments();
    if (count === 0) {
      await seedCatalogToMongo();
    }

    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const q = searchParams.get("q");

    const filter = {};
    if (category && category !== "All") {
      filter.category = category;
    }
    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: "i" } },
        { subtitle: { $regex: q, $options: "i" } },
        { category: { $regex: q, $options: "i" } },
      ];
    }

    const docs = await Course.find(filter).lean();
    return NextResponse.json({ ok: true, count: docs.length, courses: docs });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error?.message || "Failed to fetch courses" },
      { status: 500 }
    );
  }
}
