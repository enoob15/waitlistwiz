// Supabase-backed store — replaces in-memory storage
// All data persists in the Supabase database (CronPing project)

import { getSupabaseAdmin } from "./supabase";

export type WaitlistEntry = {
  id: string;
  email: string;
  slug: string;
  referralCode: string;
  referrerCode?: string;
  createdAt: string;
  position: number;
};

export type WaitlistConfig = {
  slug: string;
  title: string;
  description: string;
  theme: "gradient" | "sunset" | "ocean" | "forest" | "dark";
  createdAt: string;
  plan: string;
};

// ─── Waitlist config operations ───────────────────────────────

export async function getConfig(slug: string): Promise<WaitlistConfig | null> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("waitlists")
    .select("slug, title, description, theme, created_at, plan")
    .eq("slug", slug)
    .single();

  if (error || !data) return null;

  return {
    slug: data.slug,
    title: data.title,
    description: data.description,
    theme: data.theme,
    createdAt: data.created_at,
    plan: data.plan,
  };
}

export async function createConfig(
  slug: string,
  title: string,
  description: string,
  theme: WaitlistConfig["theme"] = "gradient",
  ownerEmail?: string,
): Promise<WaitlistConfig> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("waitlists")
    .insert({
      slug,
      title,
      description,
      theme,
      owner_email: ownerEmail || null,
      plan: "free",
    })
    .select()
    .single();

  if (error) {
    // If already exists, return existing
    if (error.code === "23505") {
      const existing = await getConfig(slug);
      if (existing) return existing;
    }
    throw new Error(`Failed to create waitlist: ${error.message}`);
  }

  return {
    slug: data.slug,
    title: data.title,
    description: data.description,
    theme: data.theme,
    createdAt: data.created_at,
    plan: data.plan,
  };
}

// ─── Signup operations ────────────────────────────────────────

export async function getEntries(slug: string): Promise<WaitlistEntry[]> {
  const supabase = getSupabaseAdmin();

  // First get the waitlist id
  const { data: waitlist } = await supabase
    .from("waitlists")
    .select("id")
    .eq("slug", slug)
    .single();

  if (!waitlist) return [];

  const { data, error } = await supabase
    .from("signups")
    .select("id, email, referral_code, referred_by, position, created_at")
    .eq("waitlist_id", waitlist.id)
    .order("position", { ascending: true });

  if (error || !data) return [];

  return data.map((row) => ({
    id: row.id,
    email: row.email,
    slug,
    referralCode: row.referral_code,
    referrerCode: row.referred_by || undefined,
    createdAt: row.created_at,
    position: row.position,
  }));
}

export async function addEntry(
  slug: string,
  email: string,
  referrerCode?: string,
): Promise<{ entry: WaitlistEntry; position: number; totalSignups: number } | { error: string }> {
  const supabase = getSupabaseAdmin();

  // Get the waitlist
  const { data: waitlist, error: wlError } = await supabase
    .from("waitlists")
    .select("id, plan")
    .eq("slug", slug)
    .single();

  if (wlError || !waitlist) {
    return { error: "Waitlist not found" };
  }

  // Check plan limits
  const { count } = await supabase
    .from("signups")
    .select("*", { count: "exact", head: true })
    .eq("waitlist_id", waitlist.id);

  const plan = waitlist.plan || "free";
  const limits = getLimitsForPlan(plan);
  if (count !== null && count >= limits.maxSignups) {
    return { error: `This waitlist has reached its signup limit (${limits.maxSignups}). Upgrade to continue accepting signups.` };
  }

  // Check duplicate
  const { data: existing } = await supabase
    .from("signups")
    .select("id")
    .eq("waitlist_id", waitlist.id)
    .eq("email", email)
    .single();

  if (existing) {
    return { error: "You're already on the list!" };
  }

  // Get next position
  const { data: maxRow } = await supabase
    .from("signups")
    .select("position")
    .eq("waitlist_id", waitlist.id)
    .order("position", { ascending: false })
    .limit(1)
    .single();

  const nextPosition = (maxRow?.position || 0) + 1;
  const referralCode = generateReferralCode(slug);

  // Validate referrer if provided
  let validReferrer = referrerCode?.toUpperCase() || null;
  if (validReferrer) {
    const { data: referrer } = await supabase
      .from("signups")
      .select("id")
      .eq("waitlist_id", waitlist.id)
      .eq("referral_code", validReferrer)
      .single();
    if (!referrer) {
      validReferrer = null; // Ignore invalid referrer
    }
  }

  const { data: inserted, error: insertError } = await supabase
    .from("signups")
    .insert({
      waitlist_id: waitlist.id,
      email,
      referral_code: referralCode,
      referred_by: validReferrer,
      position: nextPosition,
    })
    .select()
    .single();

  if (insertError) {
    if (insertError.code === "23505") {
      return { error: "You're already on the list!" };
    }
    return { error: `Failed to sign up: ${insertError.message}` };
  }

  const totalSignups = nextPosition;

  return {
    entry: {
      id: inserted.id,
      email: inserted.email,
      slug,
      referralCode: inserted.referral_code,
      referrerCode: inserted.referred_by || undefined,
      createdAt: inserted.created_at,
      position: inserted.position,
    },
    position: inserted.position,
    totalSignups,
  };
}

export async function getReferralCount(slug: string, referralCode: string): Promise<number> {
  const supabase = getSupabaseAdmin();
  const { data: waitlist } = await supabase
    .from("waitlists")
    .select("id")
    .eq("slug", slug)
    .single();

  if (!waitlist) return 0;

  const { count } = await supabase
    .from("signups")
    .select("*", { count: "exact", head: true })
    .eq("waitlist_id", waitlist.id)
    .eq("referred_by", referralCode);

  return count || 0;
}

export async function getTopReferrers(
  slug: string,
  limit = 10,
): Promise<Array<{ code: string; count: number; email: string }>> {
  const supabase = getSupabaseAdmin();
  const { data: waitlist } = await supabase
    .from("waitlists")
    .select("id")
    .eq("slug", slug)
    .single();

  if (!waitlist) return [];

  // Get all signups with referral info
  const { data, error } = await supabase
    .from("signups")
    .select("referral_code, email, referred_by")
    .eq("waitlist_id", waitlist.id)
    .not("referred_by", "is", null);

  if (error || !data) return [];

  // Count referrals per referrer
  const counts = new Map<string, { code: string; count: number; email: string }>();

  // Build a lookup of referral_code -> email
  const { data: allSignups } = await supabase
    .from("signups")
    .select("referral_code, email")
    .eq("waitlist_id", waitlist.id);

  const codeToEmail = new Map<string, string>();
  for (const s of allSignups || []) {
    codeToEmail.set(s.referral_code, s.email);
  }

  for (const row of data) {
    const code = row.referred_by;
    if (!code) continue;
    const existing = counts.get(code);
    if (existing) {
      existing.count++;
    } else {
      counts.set(code, {
        code,
        count: 1,
        email: codeToEmail.get(code) || "unknown",
      });
    }
  }

  return Array.from(counts.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export async function getTotalSignups(slug: string): Promise<number> {
  const supabase = getSupabaseAdmin();
  const { data: waitlist } = await supabase
    .from("waitlists")
    .select("id")
    .eq("slug", slug)
    .single();

  if (!waitlist) return 0;

  const { count } = await supabase
    .from("signups")
    .select("*", { count: "exact", head: true })
    .eq("waitlist_id", waitlist.id);

  return count || 0;
}

// ─── Plan management ──────────────────────────────────────────

type PlanLimits = { maxWaitlists: number; maxSignups: number };

function getLimitsForPlan(plan: string): PlanLimits {
  switch (plan) {
    case "unlimited":
      return { maxWaitlists: 5, maxSignups: 10000 };
    case "team":
      return { maxWaitlists: Infinity, maxSignups: Infinity };
    default:
      return { maxWaitlists: 1, maxSignups: 500 };
  }
}

export async function getWaitlistCountByEmail(email: string): Promise<number> {
  const supabase = getSupabaseAdmin();
  const { count } = await supabase
    .from("waitlists")
    .select("*", { count: "exact", head: true })
    .eq("owner_email", email);

  return count || 0;
}

export async function updateWaitlistPlan(slug: string, plan: string): Promise<void> {
  const supabase = getSupabaseAdmin();
  await supabase.from("waitlists").update({ plan }).eq("slug", slug);
}

// ─── Utilities ────────────────────────────────────────────────

export function generateReferralCode(slug: string): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const prefix = slug.toUpperCase().slice(0, 4);
  let code = prefix + "-";
  for (let i = 0; i < 4; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
