import { NextRequest, NextResponse } from "next/server";
import { addEntry, validateEmail, getConfig, getEntries } from "@/lib/store";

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

  // Auto-create config if it doesn't exist
  if (!getConfig(slug)) {
    return NextResponse.json({ error: "Waitlist not found" }, { status: 404 });
  }

  // Validate referrer code if provided
  if (referrerCode) {
    const entries = getEntries(slug);
    const referrer = entries.find(e => e.referralCode === referrerCode.toUpperCase());
    if (!referrer) {
      // Ignore invalid referrer, don't error
    }
  }

  const result = addEntry(slug, email, referrerCode?.toUpperCase());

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