import { NextResponse } from "next/server";
import { seedCatalogToMongo } from "@/lib/seedCatalog";

export const dynamic = "force-dynamic";

export async function POST() {
  try {
    const result = await seedCatalogToMongo();
    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error?.message || "Seed failed" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return POST();
}
