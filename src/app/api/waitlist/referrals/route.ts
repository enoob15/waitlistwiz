import { NextRequest, NextResponse } from "next/server";
import { getTopReferrers, getTotalSignups } from "@/lib/store";

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug") || "demo";

  const [totalSignups, topReferrers] = await Promise.all([
    getTotalSignups(slug),
    getTopReferrers(slug, 5),
  ]);

  return NextResponse.json({
    totalSignups,
    topReferrers: topReferrers.map(r => ({
      code: r.code,
      count: r.count,
      maskedEmail: r.email.replace(/(.{2}).*@(.{2}).*/, "$1***@$2***"),
    })),
  });
}
