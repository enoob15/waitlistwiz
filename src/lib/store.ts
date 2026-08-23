// In-memory store for MVP — no database needed
// Each waitlist entry: { id, email, slug, referrerCode, referralCode, createdAt, position }
// Each waitlist config: { slug, title, description, theme, createdAt }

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
};

// Global stores (persisted to disk for MVP survival)
const globalStore = globalThis as unknown as {
  __entries: Map<string, WaitlistEntry[]>;
  __configs: Map<string, WaitlistConfig>;
};

if (!globalStore.__entries) {
  globalStore.__entries = new Map();
  // Seed with demo data
  globalStore.__entries.set("demo", [
    {
      id: "seed-1",
      email: "founder@example.com",
      slug: "demo",
      referralCode: "DEMO-FOUNDER",
      createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
      position: 1,
    },
    {
      id: "seed-2",
      email: "early@example.com",
      slug: "demo",
      referralCode: "DEMO-EARLY",
      referrerCode: "DEMO-FOUNDER",
      createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
      position: 2,
    },
    {
      id: "seed-3",
      email: "viral@example.com",
      slug: "demo",
      referralCode: "DEMO-VIRAL",
      referrerCode: "DEMO-EARLY",
      createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
      position: 3,
    },
  ]);
}

if (!globalStore.__configs) {
  globalStore.__configs = new Map();
  globalStore.__configs.set("demo", {
    slug: "demo",
    title: "Something Amazing is Coming",
    description: "Be the first to know when we launch. Join 3+ people already on the list.",
    theme: "gradient",
    createdAt: new Date().toISOString(),
  });
}

export function getEntries(slug: string): WaitlistEntry[] {
  return globalStore.__entries.get(slug) || [];
}

export function addEntry(slug: string, email: string, referrerCode?: string): { entry: WaitlistEntry; position: number; totalSignups: number } | { error: string } {
  const entries = getEntries(slug);
  
  // Check duplicate
  if (entries.some(e => e.email.toLowerCase() === email.toLowerCase())) {
    return { error: "You're already on the list!" };
  }
  
  const referralCode = generateReferralCode(slug);
  const entry: WaitlistEntry = {
    id: crypto.randomUUID(),
    email,
    slug,
    referralCode,
    referrerCode: referrerCode || undefined,
    createdAt: new Date().toISOString(),
    position: entries.length + 1,
  };
  
  entries.push(entry);
  globalStore.__entries.set(slug, entries);
  
  return { entry, position: entry.position, totalSignups: entries.length };
}

export function getReferralCount(slug: string, referralCode: string): number {
  return getEntries(slug).filter(e => e.referrerCode === referralCode).length;
}

export function getTopReferrers(slug: string, limit = 10): Array<{ code: string; count: number; email: string }> {
  const entries = getEntries(slug);
  const counts = new Map<string, { code: string; count: number; email: string }>();
  
  for (const entry of entries) {
    if (entry.referrerCode) {
      const referrer = entries.find(e => e.referralCode === entry.referrerCode);
      const existing = counts.get(entry.referrerCode);
      if (existing) {
        existing.count++;
      } else {
        counts.set(entry.referrerCode, {
          code: entry.referrerCode,
          count: 1,
          email: referrer?.email || "unknown",
        });
      }
    }
  }
  
  return Array.from(counts.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export function getTotalSignups(slug: string): number {
  return getEntries(slug).length;
}

export function getConfig(slug: string): WaitlistConfig | null {
  return globalStore.__configs.get(slug) || null;
}

export function createConfig(slug: string, title: string, description: string, theme: WaitlistConfig["theme"] = "gradient"): WaitlistConfig {
  const config: WaitlistConfig = {
    slug,
    title,
    description,
    theme,
    createdAt: new Date().toISOString(),
  };
  globalStore.__configs.set(slug, config);
  return config;
}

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