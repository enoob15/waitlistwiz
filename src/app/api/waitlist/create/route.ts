import { NextRequest, NextResponse } from "next/server";
import { createConfig, getConfig, getWaitlistCountByEmail } from "@/lib/store";
import { validateEmail } from "@/lib/store";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const slug = body.slug?.trim()?.toLowerCase().replace(/[^a-z0-9-]/g, "");
  if (!slug || slug.length < 2) {
    return NextResponse.json({ error: "Slug must be at least 2 characters (alphanumeric + hyphens only)" }, { status: 400 });
  }

  const title = body.title?.trim() || "Something Amazing is Coming";
  const description = body.description?.trim() || "Be the first to know when we launch.";
  const theme = body.theme || "gradient";
  const ownerEmail = body.ownerEmail?.trim()?.toLowerCase();

  // Validate owner email if provided
  if (ownerEmail && !validateEmail(ownerEmail)) {
    return NextResponse.json({ error: "Invalid owner email" }, { status: 400 });
  }

  // Check if slug already taken
  const existing = await getConfig(slug);
  if (existing) {
    return NextResponse.json({ error: "This URL slug is already taken" }, { status: 409 });
  }

  // Check free tier limits if owner email provided
  if (ownerEmail) {
    const count = await getWaitlistCountByEmail(ownerEmail);
    if (count >= 1) {
      return NextResponse.json({
        error: "Free plan allows 1 waitlist. Upgrade to create more.",
        upgradeUrl: "/#pricing",
      }, { status: 403 });
    }
  }

  try {
    const config = await createConfig(slug, title, description, theme, ownerEmail);
    return NextResponse.json({
      success: true,
      slug: config.slug,
      url: `/w/${config.slug}`,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create waitlist";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
