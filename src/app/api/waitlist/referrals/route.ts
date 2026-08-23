import { NextRequest, NextResponse } from "next/server";
import { getReferralCount, getTopReferrers, getTotalSignups } from "@/lib/store";

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug") || "demo";
  
  return NextResponse.json({
    totalSignups: getTotalSignups(slug),
    topReferrers: getTopReferrers(slug, 5).map(r => ({
      code: r.code,
      count: r.count,
      maskedEmail: r.email.replace(/(.{2}).*@(.{2}).*/, "$1***@$2***"),
    })),
  });
}