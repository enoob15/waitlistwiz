import { NextRequest, NextResponse } from "next/server";
import { verifyStripeWebhookSignature, StripeWebhookEvent } from "@/lib/stripe";
import { updateWaitlistPlan } from "@/lib/store";

export async function POST(req: NextRequest) {
  const payload = await req.text();
  const signatureHeader = req.headers.get("stripe-signature") || "";
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim();

  if (!webhookSecret) {
    console.error("Missing STRIPE_WEBHOOK_SECRET");
    return NextResponse.json({ error: "Webhook secret not configured" }, { status: 500 });
  }

  let event: StripeWebhookEvent;
  try {
    event = verifyStripeWebhookSignature({
      payload,
      secret: webhookSecret,
      signatureHeader,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Signature verification failed";
    console.error("Webhook signature error:", message);
    return NextResponse.json({ error: message }, { status: 400 });
  }

  const session = event.data.object;
  const email = session.customer_email || session.customer_details?.email;
  const plan = session.metadata?.plan;
  const slug = session.metadata?.slug;

  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded": {
      console.log(`Stripe checkout completed: email=${email}, plan=${plan}, slug=${slug}`);

      // Update waitlist plan if slug is provided
      if (slug && plan) {
        await updateWaitlistPlan(slug, plan);
        console.log(`Updated waitlist ${slug} to plan ${plan}`);
      }

      // In a full implementation, we would also:
      // - Store subscription details in a subscriptions table
      // - Update owner_email plan across all their waitlists
      // - Send confirmation email
      break;
    }

    case "customer.subscription.deleted": {
      // Downgrade to free plan
      if (slug) {
        await updateWaitlistPlan(slug, "free");
        console.log(`Subscription deleted: downgraded ${slug} to free`);
      }
      break;
    }

    case "customer.subscription.updated": {
      // Handle plan changes
      if (slug && plan) {
        await updateWaitlistPlan(slug, plan);
      }
      break;
    }

    default:
      // Unhandled event type — log but don't error
      console.log(`Unhandled Stripe event: ${event.type}`);
  }

  return NextResponse.json({ received: true });
}
