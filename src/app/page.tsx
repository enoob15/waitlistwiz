"use client";

import { useState } from "react";

export default function Home() {
  const [slug, setSlug] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [ownerEmail, setOwnerEmail] = useState("");
  const [theme, setTheme] = useState("gradient");
  const [created, setCreated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const themes = [
    { id: "gradient", name: "Purple Dream", colors: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" },
    { id: "sunset", name: "Sunset", colors: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)" },
    { id: "ocean", name: "Ocean", colors: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)" },
    { id: "forest", name: "Forest", colors: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)" },
    { id: "dark", name: "Midnight", colors: "linear-gradient(135deg, #2c3e50 0%, #1a1a2e 100%)" },
  ];

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/waitlist/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          title,
          description,
          theme,
          ownerEmail: ownerEmail || undefined,
        }),
      });
      const data = await res.json();

      if (res.ok) {
        const params = new URLSearchParams({ slug: data.slug || slug, title: title || "" });
        window.location.href = `/success?${params.toString()}`;
      } else {
        setError(data.error || "Failed to create waitlist");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ fontFamily: "system-ui, -apple-system, sans-serif", minHeight: "100vh", background: "#0a0a0a", color: "#fff" }}>
      {/* Hero */}
      <div style={{ padding: "4rem 1.5rem", textAlign: "center", maxWidth: 900, margin: "0 auto" }}>
        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>⚡</div>
        <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 3.5rem)", fontWeight: 900, letterSpacing: "-2px", marginBottom: "1rem" }}>
          Turn your waitlist into your growth engine
        </h1>
        <p style={{ fontSize: "1.3rem", opacity: 0.7, maxWidth: 600, margin: "0 auto 0.5rem" }}>
          Every signup gets a unique referral link and climbs the leaderboard. Your users race to bring friends, and your waitlist grows on its own.
        </p>
        <p style={{ fontSize: "1rem", opacity: 0.5, marginBottom: "2.5rem" }}>
          Free forever for your first waitlist — no credit card required.
        </p>

        {/* CTA buttons */}
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <a href="/w/demo" style={{ padding: "1rem 2rem", borderRadius: 16, background: "#667eea", color: "#fff", textDecoration: "none", fontWeight: 700, fontSize: "1.05rem" }}>
            Build your waitlist free
          </a>
          <a href="#create" style={{ padding: "1rem 2rem", borderRadius: 16, background: "rgba(255,255,255,0.1)", color: "#fff", textDecoration: "none", fontWeight: 700, fontSize: "1.05rem" }}>
            Create Your Own
          </a>
        </div>
      </div>

      {/* How It Works */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "2rem 1.5rem" }}>
        <h2 style={{ fontSize: "1.8rem", fontWeight: 800, textAlign: "center", marginBottom: "2rem" }}>
          How the viral loop works
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.5rem" }}>
          {[
            { step: "1", icon: "📝", title: "Visitor signs up", desc: "They enter their email on your waitlist page and get a unique referral code." },
            { step: "2", icon: "🔗", title: "They share their link", desc: "Each signup gets a personal referral link to share on Twitter, WhatsApp, etc." },
            { step: "3", icon: "📈", title: "They climb the ranks", desc: "Every referral boosts their position. The leaderboard drives competition." },
            { step: "4", icon: "🚀", title: "Your list goes viral", desc: "Each new signup becomes a new promoter. Growth compounds automatically." },
          ].map((s, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 16, padding: "1.5rem", border: "1px solid rgba(255,255,255,0.1)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
                <span style={{ background: "#667eea", borderRadius: "50%", width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.85rem", fontWeight: 700 }}>{s.step}</span>
                <span style={{ fontSize: "1.5rem" }}>{s.icon}</span>
              </div>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.5rem" }}>{s.title}</h3>
              <p style={{ fontSize: "0.9rem", opacity: 0.6, lineHeight: 1.5 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "3rem 1.5rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
          {[
            { icon: "🔥", title: "Viral Referral Engine", desc: "Every signup gets a unique referral link. Track who brought who. Reward your biggest advocates." },
            { icon: "🎨", title: "5 Beautiful Themes", desc: "Gradient, sunset, ocean, forest, midnight. One click to match your brand." },
            { icon: "🗄️", title: "Supabase Powered", desc: "Real database persistence. Your data is safe, scalable, and always available." },
            { icon: "📊", title: "Live Leaderboard", desc: "Top referrers get highlighted automatically. Gamify your launch." },
            { icon: "🔗", title: "Custom URLs", desc: "waitlistwiz.vercel.app/w/yourproduct — clean, shareable, memorable." },
            { icon: "🔒", title: "Row-Level Security", desc: "Public can read metadata. Only you can manage your waitlists. Secure by default." },
          ].map((f, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 16, padding: "1.5rem", border: "1px solid rgba(255,255,255,0.1)" }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>{f.icon}</div>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.5rem" }}>{f.title}</h3>
              <p style={{ fontSize: "0.9rem", opacity: 0.6, lineHeight: 1.5 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div id="pricing" style={{ maxWidth: 900, margin: "0 auto", padding: "3rem 1.5rem" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: 800, textAlign: "center", marginBottom: "0.5rem" }}>Simple Pricing</h2>
        <p style={{ textAlign: "center", opacity: 0.5, marginBottom: "2.5rem" }}>Start free. Upgrade when you need more.</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem", maxWidth: 800, margin: "0 auto" }}>
          {/* Free */}
          <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 24, padding: "2rem", border: "1px solid rgba(255,255,255,0.1)" }}>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.5rem" }}>Free</h3>
            <p style={{ fontSize: "2.5rem", fontWeight: 900, marginBottom: "1rem" }}>$0<span style={{ fontSize: "1rem", opacity: 0.5, fontWeight: 400 }}>/mo</span></p>
            <ul style={{ listStyle: "none", padding: 0, marginBottom: "1.5rem" }}>
              {["1 waitlist", "Up to 500 signups", "All 5 themes", "Referral tracking", "Live leaderboard"].map((f, i) => (
                <li key={i} style={{ fontSize: "0.9rem", opacity: 0.7, marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <span style={{ color: "#43e97b" }}>✓</span> {f}
                </li>
              ))}
            </ul>
            <a href="#create" style={{ display: "block", textAlign: "center", padding: "0.75rem", borderRadius: 12, background: "rgba(255,255,255,0.1)", color: "#fff", textDecoration: "none", fontWeight: 700, fontSize: "0.95rem" }}>
              Get Started Free
            </a>
          </div>

          {/* Unlimited */}
          <div style={{ background: "rgba(102,126,234,0.15)", borderRadius: 24, padding: "2rem", border: "2px solid #667eea", position: "relative" }}>
            <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: "#667eea", padding: "0.25rem 1rem", borderRadius: 12, fontSize: "0.75rem", fontWeight: 700 }}>
              POPULAR
            </div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.5rem" }}>Unlimited</h3>
            <p style={{ fontSize: "2.5rem", fontWeight: 900, marginBottom: "1rem" }}>$9<span style={{ fontSize: "1rem", opacity: 0.5, fontWeight: 400 }}>/mo</span></p>
            <ul style={{ listStyle: "none", padding: 0, marginBottom: "1.5rem" }}>
              {["5 waitlists", "Up to 10,000 signups", "All themes", "Referral tracking", "Leaderboard", "Email notifications", "Priority support"].map((f, i) => (
                <li key={i} style={{ fontSize: "0.9rem", opacity: 0.8, marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <span style={{ color: "#667eea" }}>✓</span> {f}
                </li>
              ))}
            </ul>
            <a href="#create" style={{ display: "block", textAlign: "center", padding: "0.75rem", borderRadius: 12, background: "#667eea", color: "#fff", textDecoration: "none", fontWeight: 700, fontSize: "0.95rem" }}>
              Upgrade to Unlimited
            </a>
          </div>

          {/* Team */}
          <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 24, padding: "2rem", border: "1px solid rgba(255,255,255,0.1)" }}>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.5rem" }}>Team</h3>
            <p style={{ fontSize: "2.5rem", fontWeight: 900, marginBottom: "1rem" }}>$29<span style={{ fontSize: "1rem", opacity: 0.5, fontWeight: 400 }}>/mo</span></p>
            <ul style={{ listStyle: "none", padding: 0, marginBottom: "1.5rem" }}>
              {["Unlimited waitlists", "Unlimited signups", "All themes", "API access", "Webhook integrations", "Team management", "Custom branding", "Dedicated support"].map((f, i) => (
                <li key={i} style={{ fontSize: "0.9rem", opacity: 0.7, marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <span style={{ color: "#f5576c" }}>✓</span> {f}
                </li>
              ))}
            </ul>
            <a href="#create" style={{ display: "block", textAlign: "center", padding: "0.75rem", borderRadius: 12, background: "rgba(255,87,108,0.2)", color: "#fff", textDecoration: "none", fontWeight: 700, fontSize: "0.95rem", border: "1px solid rgba(255,87,108,0.4)" }}>
              Go Team
            </a>
          </div>
        </div>
      </div>

      {/* Create Form */}
      <div id="create" style={{ maxWidth: 600, margin: "0 auto", padding: "2rem 1.5rem 4rem" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: 800, textAlign: "center", marginBottom: "0.5rem" }}>Create Your Waitlist</h2>
        <p style={{ textAlign: "center", opacity: 0.5, marginBottom: "2rem" }}>Fill in the details. We'll generate your page instantly.</p>

        {created ? (
          <div style={{ background: "rgba(102,126,234,0.15)", borderRadius: 24, padding: "2rem", textAlign: "center", border: "1px solid rgba(102,126,234,0.3)" }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✅</div>
            <h3 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "1rem" }}>Your waitlist is live!</h3>
            <p style={{ marginBottom: "1.5rem", opacity: 0.7 }}>
              Share this link to start collecting signups:
            </p>
            <div style={{ background: "rgba(0,0,0,0.3)", borderRadius: 12, padding: "1rem", marginBottom: "1.5rem" }}>
              <a href={`/w/${slug || "demo"}`} style={{ color: "#667eea", fontSize: "1rem", fontWeight: 600, wordBreak: "break-all" }}>
                waitlistwiz.vercel.app/w/{slug || "demo"}
              </a>
            </div>
            <a href={`/w/${slug || "demo"}`} style={{ display: "inline-block", padding: "0.8rem 1.5rem", borderRadius: 12, background: "#667eea", color: "#fff", textDecoration: "none", fontWeight: 700 }}>
              View Waitlist Page →
            </a>
          </div>
        ) : (
          <form onSubmit={handleCreate} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 24, padding: "2rem", border: "1px solid rgba(255,255,255,0.1)" }}>
            {error && (
              <div style={{ background: "rgba(255,87,108,0.15)", borderRadius: 12, padding: "0.75rem 1rem", marginBottom: "1rem", fontSize: "0.9rem", color: "#f5576c" }}>
                {error}
              </div>
            )}

            <div style={{ marginBottom: "1.5rem" }}>
              <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", opacity: 0.7 }}>Waitlist URL slug</label>
              <div style={{ display: "flex", alignItems: "center", background: "rgba(0,0,0,0.3)", borderRadius: 12, overflow: "hidden" }}>
                <span style={{ padding: "0 0.75rem", opacity: 0.5, fontSize: "0.9rem" }}>/w/</span>
                <input
                  type="text"
                  value={slug}
                  onChange={e => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))}
                  placeholder="my-awesome-product"
                  required
                  style={{ flex: 1, padding: "0.75rem 0.5rem", background: "transparent", border: "none", color: "#fff", fontSize: "1rem", outline: "none" }}
                />
              </div>
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", opacity: 0.7 }}>Headline</label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="Something Amazing is Coming"
                required
                style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: 12, background: "rgba(0,0,0,0.3)", border: "none", color: "#fff", fontSize: "1rem", outline: "none", boxSizing: "border-box" }}
              />
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", opacity: 0.7 }}>Description</label>
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Be the first to know when we launch."
                rows={3}
                style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: 12, background: "rgba(0,0,0,0.3)", border: "none", color: "#fff", fontSize: "1rem", outline: "none", boxSizing: "border-box" }}
              />
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", opacity: 0.7 }}>Your email (optional — for account management)</label>
              <input
                type="email"
                value={ownerEmail}
                onChange={e => setOwnerEmail(e.target.value)}
                placeholder="you@example.com"
                style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: 12, background: "rgba(0,0,0,0.3)", border: "none", color: "#fff", fontSize: "1rem", outline: "none", boxSizing: "border-box" }}
              />
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", opacity: 0.7 }}>Theme</label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "0.5rem" }}>
                {themes.map(t => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTheme(t.id)}
                    style={{
                      padding: "0.5rem",
                      borderRadius: 10,
                      border: theme === t.id ? "2px solid #667eea" : "2px solid transparent",
                      background: t.colors,
                      cursor: "pointer",
                      color: "#fff",
                      fontSize: "0.7rem",
                      fontWeight: 600,
                      height: 48,
                    }}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "1rem 1.25rem",
                borderRadius: 16,
                border: "none",
                fontSize: "1rem",
                fontWeight: 700,
                cursor: loading ? "wait" : "pointer",
                background: "#667eea",
                color: "#fff",
              }}
            >
              {loading ? "Creating..." : "Create Waitlist →"}
            </button>
          </form>
        )}
      </div>

      {/* Footer */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", padding: "2rem 1.5rem", textAlign: "center", opacity: 0.4, fontSize: "0.85rem" }}>
        <p>WaitlistWiz — Built with Next.js, Supabase & Stripe</p>
      </div>
    </div>
  );
}
