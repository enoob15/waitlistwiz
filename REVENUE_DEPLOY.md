# WaitlistWiz — Revenue Deployment Guide

This guide covers the exact steps to go live with Stripe payments and start collecting revenue.

## Prerequisites

- [x] Supabase project configured (CronPing: `gqroacvjeiexocovjxqo`)
- [x] Database schema deployed (waitlists + signups tables with RLS)
- [x] `.env.local` with Supabase keys
- [ ] Stripe account (create at https://dashboard.stripe.com)

## Step 1: Create Stripe Products & Prices

1. Log into the [Stripe Dashboard](https://dashboard.stripe.com/products)
2. Create two products:

### WaitlistWiz Unlimited — $9/month
- **Product name:** WaitlistWiz Unlimited
- **Pricing:** $9.00 USD / month (recurring)
- **Lookup key:** `waitlistwiz-unlimited-monthly`
- After creating, copy the **Price ID** (starts with `price_...`)

### WaitlistWiz Team — $29/month
- **Product name:** WaitlistWiz Team
- **Pricing:** $29.00 USD / month (recurring)
- **Lookup key:** `waitlistwiz-team-monthly`
- After creating, copy the **Price ID** (starts with `price_...`)

## Step 2: Set Environment Variables

Set these in your `.env.local` (for local dev) and in Vercel project settings (for production):

```bash
# Stripe secret key (from https://dashboard.stripe.com/apikeys)
STRIPE_SECRET_KEY=***    # or sk_test_... for testing

# Stripe webhook signing secret (created in Step 3)
STRIPE_WEBHOOK_SECRET=***

# Price IDs from Step 1
STRIPE_UNLIMITED_PRICE_ID=price_...
STRIPE_TEAM_PRICE_ID=price_...
```

### Setting env vars in Vercel:
```bash
# Install Vercel CLI if needed
npm i -g vercel

# Link project (if not already linked)
vercel link

# Set each env var
vercel env add STRIPE_SECRET_KEY
vercel env add STRIPE_WEBHOOK_SECRET
vercel env add STRIPE_UNLIMITED_PRICE_ID
vercel env add STRIPE_TEAM_PRICE_ID
```

Also ensure Supabase env vars are set in Vercel:
```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add SUPABASE_SERVICE_ROLE_KEY
vercel env add NEXT_PUBLIC_URL
```

## Step 3: Configure Stripe Webhook

1. Go to [Stripe Dashboard → Developers → Webhooks](https://dashboard.stripe.com/webhooks)
2. Click **Add endpoint**
3. Set the endpoint URL to:
   - **Production:** `https://waitlistwiz.vercel.app/api/webhooks/stripe`
   - **Local testing:** Use `stripe listen --forward-to localhost:3000/api/webhooks/stripe`
4. Select these events to listen for:
   - `checkout.session.completed`
   - `checkout.session.async_payment_succeeded`
   - `customer.subscription.deleted`
   - `customer.subscription.updated`
5. Copy the **Signing secret** (starts with `whsec_...`)
6. Set it as `STRIPE_WEBHOOK_SECRET` in your environment variables

## Step 4: Test with Stripe CLI (Optional but Recommended)

```bash
# Install Stripe CLI
# https://stripe.com/docs/stripe-cli

# Forward webhooks to local server
stripe listen --forward-to localhost:3000/api/webhooks/stripe

# In another terminal, start the dev server
npm run dev

# Trigger a test checkout event
stripe trigger checkout.session.completed
```

## Step 5: Deploy to Vercel

```bash
# Build locally to verify
npm run build

# Deploy to Vercel
vercel --prod
```

## Step 6: Verify Production

1. Visit `https://waitlistwiz.vercel.app` — landing page should load
2. Create a test waitlist at `/w/test-product`
3. Sign up with a test email
4. Verify the referral link works
5. Test a Stripe checkout flow:
   - Go to the pricing section
   - Click "Upgrade to Unlimited" or "Go Team"
   - Complete the Stripe checkout (use test card: 4242 4242 4242 4242)
   - Verify the webhook updates the waitlist plan

## Architecture Overview

```
┌──────────────────┐     ┌──────────────────┐     ┌──────────────────┐
│   Next.js App    │────▶│    Supabase      │     │     Stripe       │
│  (Vercel)        │     │  (Postgres +     │     │  (Payments +     │
│                  │     │   RLS)           │     │   Subscriptions) │
└────────┬─────────┘     └──────────────────┘     └────────┬─────────┘
         │                                                  │
         │  POST /api/checkout                              │
         │  ──────────────────────────────────────────────▶│
         │                                                  │
         │  POST /api/webhooks/stripe                       │
         │  ◀──────────────────────────────────────────────│
         │                                                  │
         │  Waitlist CRUD ──▶ Supabase (RLS protected)     │
         │  Signup form   ──▶ Supabase (public insert)      │
         │  Leaderboard   ──▶ Supabase (public read)        │
```

## Database Schema

### `waitlists` table
| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| slug | TEXT | Unique URL slug |
| title | TEXT | Waitlist headline |
| description | TEXT | Waitlist description |
| owner_email | TEXT | Creator's email |
| theme | TEXT | Visual theme (gradient/sunset/ocean/forest/dark) |
| plan | TEXT | Subscription plan (free/unlimited/team) |
| created_at | TIMESTAMPTZ | Creation timestamp |

### `signups` table
| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| waitlist_id | UUID | FK to waitlists |
| email | TEXT | Signup email (unique per waitlist) |
| referral_code | TEXT | Unique referral code |
| referred_by | TEXT | Referrer's referral code |
| position | INTEGER | Signup position |
| created_at | TIMESTAMPTZ | Signup timestamp |

### RLS Policies
- **Public read** on waitlists (metadata only)
- **Public insert** on waitlists (creation)
- **Public read** on signups (for leaderboard/counts)
- **Public insert** on signups (signup form)
- **Service role** used server-side for plan management

## Plan Limits

| Plan | Max Waitlists | Max Signups | Price |
|------|---------------|-------------|-------|
| Free | 1 | 500 | $0 |
| Unlimited | 5 | 10,000 | $9/mo |
| Team | ∞ | ∞ | $29/mo |

## Troubleshooting

### "Missing STRIPE_SECRET_KEY"
Set the `STRIPE_SECRET_KEY` environment variable in Vercel. The app will work without it for free-tier functionality, but checkout will fail.

### Webhook signature verification fails
Ensure `STRIPE_WEBHOOK_SECRET` matches the signing secret from your Stripe webhook endpoint configuration.

### Stripe price not found
Either set `STRIPE_UNLIMITED_PRICE_ID` / `STRIPE_TEAM_PRICE_ID` env vars, or create Stripe prices with the lookup keys `waitlistwiz-unlimited-monthly` and `waitlistwiz-team-monthly`.

### Supabase connection fails
Verify `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (client-side) and `SUPABASE_SERVICE_ROLE_KEY` (server-side) are set correctly.

## Revenue Notes

- Stripe processing fees: 2.9% + 30¢ per transaction
- At $9/mo: you receive ~$8.44 per Unlimited subscriber
- At $29/mo: you receive ~$28.16 per Team subscriber
- Break-even at just 1 paid subscriber covering Vercel + Supabase free tier costs
