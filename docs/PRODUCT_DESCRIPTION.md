# WaitlistWiz — Product Description

## What It Is

WaitlistWiz is a tool for creating viral waitlist pages with built-in referral tracking. You create a waitlist, pick a theme, and share a link. When people sign up, each one gets a unique referral code and a personal share link. Every time someone uses their link to join, the referrer moves up the leaderboard. The page updates in real time.

The product is a web application built with Next.js and Supabase. You create a waitlist by choosing a URL slug, writing a headline and description, and selecting a theme. WaitlistWiz generates a page at `/w/your-slug` with an email signup form, a live signup counter, and a leaderboard showing the top referrers. When someone joins, they see their position on the list and a referral link they can share on Twitter, WhatsApp, or anywhere else.

The referral mechanics are the core of it. When a visitor arrives with a `?ref=CODE` parameter in the URL, the page notes that they were referred. When they sign up, the referrer's code is recorded. The leaderboard ranks signups by how many people they have referred. This creates a game: people want to be at the top of the leaderboard, so they share their link with friends, coworkers, and followers. Each new signup becomes a new promoter, and the waitlist grows without you spending money on ads.

The data persists in Supabase with row-level security. Public visitors can read waitlist metadata (signup count, leaderboard) but cannot read email addresses or manage waitlists. Only the waitlist owner can access management features. Signups are deduplicated by email, and plan limits are enforced at the database level.

## Why It Exists

A waitlist is the cheapest growth tool a founder has. You put up a page, collect emails, and build an audience before your product is ready. The problem is that a plain waitlist is a one-way street: people sign up and forget about you. They have no reason to share your waitlist with anyone.

Referral mechanics fix this. When signups get a personal link and a leaderboard position, they have a reason to share. They want to climb the ranks. They want early access. They text the link to friends, post it on Twitter, and drop it in Slack channels. Each referral that joins becomes a new person with their own link, and the loop continues.

The tools that do this exist, but they make it complicated. Waitlistr charges for referral mechanics as a premium feature. Prefinery has a full campaign management interface that takes 20 minutes to configure before you have a working page. Viral Loops is a marketing platform that happens to include waitlists. Each one is more than most founders need.

WaitlistWiz makes the viral loop dead simple. You create a page in 60 seconds. Signups get a referral code automatically. The leaderboard updates in real time. There are five themes to choose from and no design work required. The free tier gives you one waitlist with 500 signups, which is enough to validate most early products. When you need more, the Unlimited plan is $9/month.

The Supabase persistence matters. In the MVP, data was stored in memory, which meant every server restart wiped signups. Now, every signup, referral, and waitlist configuration is stored in Postgres with row-level security. Your data survives deploys, scaling events, and traffic spikes. The leaderboard and signup counts are accurate and consistent.

## Scenario-Driven Narrative

### Daniel: The Solo Founder Validating an Idea

Daniel is a developer in Berlin building an AI-powered resume builder. He has been working on it nights and weekends for two months. He is not ready to launch but wants to know if anyone cares. He needs a waitlist page he can share on Twitter and in a few Hacker News comments.

Daniel goes to waitlistwiz.vercel.app, types in the slug "resumeforge", writes a headline ("AI resumes that get past the ATS"), adds a one-line description, and picks the "Ocean" theme. He clicks create. The page is live at waitlistwiz.vercel.app/w/resumeforge in under a minute.

He tweets the link. Within the first hour, 12 people sign up. Each one gets a referral code and a share link. One of them, a product manager named Lisa, posts the link in a Slack community for job seekers. By the end of the day, 47 people are on the list and Lisa is at the top of the leaderboard with 8 referrals.

Daniel checks the stats endpoint and sees 47 signups, with 15 of them coming through referrals. He did not pay for ads. He did not email a list. The waitlist is growing because his early signups are competing for the top spot on the leaderboard. Two weeks later, he has 300 signups and knows which ones are most engaged (the top of the leaderboard) when he is ready to send beta invites.

### Maya: The Newsletter Creator Building Pre-Launch Hype

Maya writes a newsletter about personal finance for freelancers. She has 2,000 subscribers on Substack and is launching a paid course. She wants a waitlist that rewards people for sharing with their networks.

Maya creates a waitlist at waitlistwiz.vercel.app/w/freelance-finance with the "Sunset" theme. She names it "The Freelancer's Money Course" and describes it as "A 4-week course on taxes, pricing, and saving for freelancers." She shares the link with her Substack audience and on her Instagram story.

Her subscribers start signing up. Each one gets a referral link. Maya's most engaged reader, a freelancer named Tom, shares his link in three different Discord servers for freelance designers. He gets 22 referrals and holds the #1 spot on the leaderboard for three days. Another reader, Priya, posts her link on LinkedIn and gets 14 referrals.

The leaderboard becomes a talking point. People in Maya's audience share screenshots of their position. The waitlist grows from 2,000 (her existing audience) to 3,400 in 10 days, with 600 of those signups coming through referrals. When Maya launches the course, she gives the top 10 referrers free access as a reward for their advocacy. The waitlist gave her both an audience and a list of her most engaged supporters.

### Kenji: The SaaS Builder Tracking Referral Sources

Kenji is building a developer tool for API testing. He wants to know which channels drive the most signups. He creates a waitlist at waitlistwiz.vercel.app/w/apitest-pro and shares the base link on Twitter, Reddit, and Hacker News.

But Kenji also wants to track which signups come from referrals vs. organic. The referral data is available through the stats API. He calls `GET /api/waitlist/stats?slug=apitest-pro` and gets back the total signup count and the top referrers with their referral counts. He can see that 40% of signups came through referral links, and the top referrer (a dev advocate named Rachel) brought in 18 people.

Kenji uses this data to decide where to focus his launch efforts. The referral-driven signups are more likely to convert because they came with a personal recommendation. When he sends beta invites, he starts with the referred signups first. The leaderboard gave him a natural ranking of engagement without any additional tracking infrastructure.

## Examples

### Creating a Waitlist

Go to waitlistwiz.vercel.app. Fill in the form:

- **Slug:** `yourproduct` (becomes `/w/yourproduct`)
- **Headline:** "Something amazing is coming"
- **Description:** "Be the first to know when we launch."
- **Theme:** Purple Dream, Sunset, Ocean, Forest, or Midnight
- **Email:** Optional, for account management

Click "Create Waitlist." The page is live immediately.

### The Signup Flow

A visitor arrives at `waitlistwiz.vercel.app/w/yourproduct`. They see the headline, description, a signup count, and an email input. They enter their email and click submit.

The response shows:

```
You're #47 on the list!

Your referral link:
waitlistwiz.vercel.app/w/yourproduct?ref=ABCD1234

[𝕏 Tweet]  [📋 Copy]

342 people on the list · You're #47
```

### The Leaderboard

The page includes a leaderboard showing the top 5 referrers:

```
📊 Top Referrers
1. ja***@gm*** — 12 referrals
2. pe***@ya*** — 8 referrals
3. to***@ic*** — 5 referrals
4. ma***@gm*** — 3 referrals
5. al***@ho*** — 2 referrals
```

Email addresses are masked for privacy. Only the referrer's code and masked email are shown publicly.

### API Endpoints

**Sign up:**
```bash
curl -X POST https://waitlistwiz.vercel.app/api/waitlist/signup \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "slug": "yourproduct", "referrerCode": "ABCD1234"}'
```

Response:
```json
{
  "success": true,
  "position": 47,
  "totalSignups": 342,
  "referralCode": "XYZ9801",
  "shareUrl": "https://waitlistwiz.vercel.app/w/yourproduct?ref=XYZ9801"
}
```

**Get stats:**
```bash
curl "https://waitlistwiz.vercel.app/api/waitlist/stats?slug=yourproduct"
```

Response:
```json
{
  "slug": "yourproduct",
  "title": "Something amazing is coming",
  "description": "Be the first to know when we launch.",
  "theme": "gradient",
  "totalSignups": 342
}
```

**Get leaderboard:**
```bash
curl "https://waitlistwiz.vercel.app/api/waitlist/referrals?slug=yourproduct"
```

Response:
```json
{
  "totalSignups": 342,
  "topReferrers": [
    { "code": "ABCD1234", "count": 12, "maskedEmail": "ja***@gm***" },
    { "code": "EFGH5678", "count": 8, "maskedEmail": "pe***@ya***" }
  ]
}
```

### Themes

Five themes are available, each with a distinct gradient background:

| Theme        | Gradient                                        |
| ------------ | ----------------------------------------------- |
| Purple Dream | Purple to indigo (`#667eea` to `#764ba2`)      |
| Sunset       | Pink to coral (`#f093fb` to `#f5576c`)         |
| Ocean        | Blue to cyan (`#4facfe` to `#00f2fe`)          |
| Forest       | Green to teal (`#43e97b` to `#38f9d7`)         |
| Midnight     | Dark slate to near-black (`#2c3e50` to `#1a1a2e`) |

## Who It's For

**Founders launching products.** You have an idea but no product yet. You want to validate demand before building. A waitlist with referral mechanics lets you measure interest and build an audience at the same time. The leaderboard tells you who your most engaged potential users are.

**Indie hackers and SaaS builders.** You are building a tool and want to collect early users. You do not want to spend time building a referral system from scratch. WaitlistWiz gives you the viral loop in 60 seconds so you can focus on the product.

**Newsletter creators.** You have an audience and want to grow it. A referral-driven waitlist turns your existing readers into promoters. The people who refer the most are your most engaged followers, and the leaderboard identifies them automatically.

**Community builders.** You are launching a community, a course, or an event. You want people to invite friends. The leaderboard gamifies sharing and creates social proof. People who see others sharing are more likely to share themselves.

**Developers who want clean data.** The stats and referral APIs give you programmatic access to your waitlist data. You can export signups, track referral sources, and integrate with your existing tools. Supabase persistence means your data is safe and queryable.

## How It Works

1. **Create your waitlist.** Go to waitlistwiz.vercel.app. Choose a URL slug, write a headline and description, pick a theme, and optionally enter your email for account management. Click create. Your page is live.

2. **Share the link.** Your waitlist is at `waitlistwiz.vercel.app/w/your-slug`. Share it on Twitter, in your newsletter, on Product Hunt, or anywhere else. People who sign up get a referral code and a personal share link.

3. **Signups refer friends.** Each person who joins sees their position on the list and a referral link. When they share the link and someone uses it to sign up, the original person's referral count goes up and they climb the leaderboard.

4. **The leaderboard updates in real time.** The top 5 referrers are shown on the waitlist page with masked email addresses. The leaderboard creates competition and gives people a reason to keep sharing.

5. **Track your growth.** Use the stats API to check total signups, or the referrals API to see top referrers. When you are ready to launch, export the list and start sending invitations. The leaderboard tells you who to invite first.

## Pricing Context

### Free — $0

For your first waitlist. You get one waitlist page with up to 500 signups. All five themes are included. Referral tracking, the live leaderboard, and the stats API are all available. No credit card is required. This is enough for most founders to validate an idea before committing to a paid plan.

### Unlimited — $9/month

For founders who need more than one waitlist or who outgrow 500 signups. You get 5 waitlists with up to 10,000 signups each. All themes, referral tracking, the leaderboard, email notifications for new signups, and priority support are included.

### Team — $29/month

For teams managing multiple waitlists. Unlimited waitlists and unlimited signups. API access for programmatic integration, webhook integrations to forward signups to other tools, team management for shared access, custom branding, and dedicated support.

All plans use the same Supabase-backed infrastructure with row-level security. The difference is volume and features, not data safety. A free waitlist is stored in the same Postgres database as a Team waitlist. Upgrade at any time, and your existing signups and referral data carry over.