import { NextRequest, NextResponse } from "next/server";
import { addEntry, validateEmail, getConfig } from "@/lib/store";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || !body.email) {
    return NextResponse.json({ error: "Email is required" }, { status: 400 });
  }

  const email = body.email.trim().toLowerCase();
  if (!validateEmail(email)) {
    return NextResponse.json({ error: "Please enter a valid email" }, { status: 400 });
  }

  const slug = body.slug?.trim()?.toLowerCase() || "demo";
  const referrerCode = body.referrerCode?.trim();

  // Verify waitlist exists
  const config = await getConfig(slug);
  if (!config) {
    return NextResponse.json({ error: "Waitlist not found" }, { status: 404 });
  }

  const result = await addEntry(slug, email, referrerCode?.toUpperCase());

  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: 409 });
  }

  return NextResponse.json({
    success: true,
    position: result.position,
    totalSignups: result.totalSignups,
    referralCode: result.entry.referralCode,
    shareUrl: `https://waitlistwiz.vercel.app/w/${slug}?ref=${result.entry.referralCode}`,
  });
}
