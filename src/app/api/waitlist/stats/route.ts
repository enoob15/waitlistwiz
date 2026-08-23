import { NextRequest, NextResponse } from "next/server";
import { getTotalSignups, getConfig } from "@/lib/store";

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug") || "demo";
  const config = getConfig(slug);
  
  return NextResponse.json({
    slug,
    title: config?.title || "Waitlist",
    totalSignups: getTotalSignups(slug),
    exists: config !== null,
  });
}