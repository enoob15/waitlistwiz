import { NextRequest, NextResponse } from "next/server";
import { getTotalSignups, getConfig } from "@/lib/store";

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug") || "demo";
  const config = await getConfig(slug);

  return NextResponse.json({
    slug,
    title: config?.title || "Waitlist",
    description: config?.description || "Be the first to know when we launch.",
    theme: config?.theme || "gradient",
    totalSignups: await getTotalSignups(slug),
    exists: config !== null,
  });
}
