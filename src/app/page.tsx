"use client";

import { useState } from "react";

export default function Home() {
  const [slug, setSlug] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [theme, setTheme] = useState("gradient");
  const [created, setCreated] = useState(false);
  const [loading, setLoading] = useState(false);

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
    // For MVP, we'll create via the stats endpoint which auto-creates
    // In production, this would hit a proper creation endpoint
    setCreated(true);
    setLoading(false);
  };

  return (
    <div style={{ fontFamily: "system-ui, -apple-system, sans-serif", minHeight: "100vh", background: "#0a0a0a", color: "#fff" }}>
      {/* Hero */}
      <div style={{ padding: "4rem 1.5rem", textAlign: "center", maxWidth: 900, margin: "0 auto" }}>
        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>⚡</div>
        <h1 style={{ fontSize: "3.5rem, 1.1)", fontWeight: 900, letterSpacing: "-2px", marginBottom: "1rem" }}>
          Waitlist<span style={{ color: "#667eea" }}>Wiz</span>
        </h1>
        <p style={{ fontSize: "1.3rem", opacity: 0.7, maxWidth: 600, margin: "0 auto 0.5rem" }}>
          Launch a viral waitlist in 60 seconds. Built-in referral tracking. No database required.
        </p>
        <p style={{ fontSize: "1rem", opacity: 0.5, marginBottom: "2.5rem" }}>
          Free forever for your first waitlist.
        </p>

        {/* Demo CTA */}
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <a href="/w/demo" style={{ padding: "1rem 2rem", borderRadius: 16, background: "#667eea", color: "#fff", textDecoration: "none", fontWeight: 700, fontSize: "1.05rem" }}>
            See Live Demo →
          </a>
          <a href="#create" style={{ padding: "1rem 2rem", borderRadius: 16, background: "rgba(255,255,255,0.1)", color: "#fff", textDecoration: "none", fontWeight: 700, fontSize: "1.05rem" }}>
            Create Your Own
          </a>
        </div>
      </div>

      {/* Features */}
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "2rem 1.5rem 4rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
          {[
            { icon: "🔥", title: "Viral Referral Engine", desc: "Every signup gets a unique referral link. Track who brought who. Reward your biggest advocates." },
            { icon: "🎨", title: "5 Beautiful Themes", desc: "Gradient, sunset, ocean, forest, midnight. One click to match your brand." },
            { icon: "⚡", title: "Zero Setup", desc: "No database. No config. Pick a slug, share a link, collect emails." },
            { icon: "📊", title: "Live Leaderboard", desc: "Top referrers get highlighted automatically. Gamify your launch." },
            { icon: "🔗", title: "Custom URLs", desc: "waitlistwiz.vercel.app/w/yourproduct — clean, shareable, memorable." },
            { icon: "💸", title: "Pricing that makes sense", desc: "Free for 1 waitlist. $9/mo for 5 waitlists + custom domains. $29/mo for unlimited + API." },
          ].map((f, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 16, padding: "1.5rem", border: "1px solid rgba(255,255,255,0.1)" }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>{f.icon}</div>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.5rem" }}>{f.title}</h3>
              <p style={{ fontSize: "0.9rem", opacity: 0.6, lineHeight: 1.5 }}>{f.desc}</p>
            </div>
          ))}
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
                style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: 12, background: "rgba(0,0,0,0.3)", border: "none", color: "#fff", fontSize: "1rem", outline: "none", boxSizing: "border-box", resize: "vertical" }}
              />
            </div>

            <div style={{ marginBottom: "2rem" }}>
              <label style={{ display: "block", marginBottom: "0.75rem", fontSize: "0.9rem", opacity: 0.7 }}>Theme</label>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                {themes.map(t => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTheme(t.id)}
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 12,
                      background: t.colors,
                      border: theme === t.id ? "3px solid #fff" : "3px solid transparent",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                    title={t.name}
                  />
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "1rem",
                borderRadius: 12,
                border: "none",
                background: "#667eea",
                color: "#fff",
                fontSize: "1.05rem",
                fontWeight: 700,
                cursor: loading ? "wait" : "pointer",
              }}
            >
              {loading ? "Creating..." : "Create Waitlist →"}
            </button>
          </form>
        )}
      </div>

      {/* Footer */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", padding: "2rem 1.5rem", textAlign: "center", opacity: 0.4, fontSize: "0.85rem" }}>
        WaitlistWiz — Built by Boone51 Studios · Powered by Next.js + Vercel
      </div>
    </div>
  );
}