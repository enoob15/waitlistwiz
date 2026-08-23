# WaitlistWiz ⚡

**Launch viral waitlists in 60 seconds. Built-in referral tracking. No database required.**

## What It Does

WaitlistWiz lets you create beautiful waitlist pages with viral referral mechanics. Every signup gets a unique referral link — share it to climb the leaderboard.

## Quick Start

```bash
npm install
npm run dev
```

Visit `http://localhost:3000/w/demo` to see the demo waitlist.

## Features

- **Viral Referral Engine** — Every signup gets a unique code. Track who brought who.
- **5 Beautiful Themes** — Gradient, sunset, ocean, forest, midnight
- **Live Leaderboard** — Top referrers highlighted automatically
- **Zero Setup** — No database, no config. Pick a slug, share a link, collect emails.
- **Custom URLs** — `/w/yourproduct` — clean and shareable
- **One-Click Share** — Twitter + clipboard copy built in

## API Endpoints

- `POST /api/waitlist/signup` — Join a waitlist `{ email, slug, referrerCode? }`
- `GET /api/waitlist/stats?slug=demo` — Get signup count + top referrers
- `GET /api/waitlist/referrals?slug=demo` — Detailed referral data

## Pricing (Planned)

- **Free** — 1 waitlist, up to 500 signups
- **Pro ($9/mo)** — 5 waitlists, unlimited signups, custom domains
- **Team ($29/mo)** — Unlimited waitlists, API access, team management, export

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- In-memory store (MVP — Supabase for production)
- Vercel (deployment)

## License

MIT — Boone51 Studios