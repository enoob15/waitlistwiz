import { NextRequest, NextResponse } from "next/server";
import {
  isStripePlan,
  getPriceIdForPlan,
  createCheckoutSession,
  getAppUrl,
} from "@/lib/stripe";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || !body.plan || !body.email) {
    return NextResponse.json({ error: "Missing plan or email" }, { status: 400 });
  }

  const plan = body.plan as string;
  if (!isStripePlan(plan)) {
    return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
  }

  const email = body.email.trim().toLowerCase();
  const slug = body.slug?.trim();

  try {
    const priceId = await getPriceIdForPlan(plan);
    const baseUrl = getAppUrl(req.headers.get("origin") || undefined);

    const session = await createCheckoutSession({
      baseUrl,
      email,
      plan,
      priceId,
      slug,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Checkout failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
