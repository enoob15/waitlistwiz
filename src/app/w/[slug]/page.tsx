"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

const THEMES: Record<string, { bg: string; accent: string; text: string }> = {
  gradient: { bg: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", accent: "#667eea", text: "#fff" },
  sunset: { bg: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)", accent: "#f5576c", text: "#fff" },
  ocean: { bg: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)", accent: "#4facfe", text: "#fff" },
  forest: { bg: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)", accent: "#43e97b", text: "#fff" },
  dark: { bg: "linear-gradient(135deg, #2c3e50 0%, #1a1a2e 100%)", accent: "#e94560", text: "#fff" },
};

export default function WaitlistPage({ params }: { params: Promise<{ slug: string }> }) {
  const [slug, setSlug] = useState("");
  const [config, setConfig] = useState<{ title: string; description: string; theme: string; totalSignups: number } | null>(null);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [position, setPosition] = useState(0);
  const [referralCode, setReferralCode] = useState("");
  const [totalSignups, setTotalSignups] = useState(0);
  const [leaderboard, setLeaderboard] = useState<Array<{ code: string; count: number; maskedEmail: string }>>([]);
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();
  const ref = searchParams.get("ref");

  useEffect(() => {
    params.then(p => {
      const s = p.slug;
      setSlug(s);
      // Fetch stats
      fetch(`/api/waitlist/stats?slug=${s}`)
        .then(r => r.json())
        .then(data => {
          setConfig({
            title: data.title,
            description: data.description || "Be the first to know when we launch.",
            theme: data.theme || "gradient",
            totalSignups: data.totalSignups,
          });
          setTotalSignups(data.totalSignups);
          setLoading(false);
        })
        .catch(() => setLoading(false));

      // Fetch leaderboard
      fetch(`/api/waitlist/referrals?slug=${s}`)
        .then(r => r.json())
        .then(data => {
          setLeaderboard(data.topReferrers || []);
        })
        .catch(() => {});
    });
  }, []);

  const theme = THEMES[config?.theme || "gradient"] || THEMES.gradient;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/waitlist/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, slug, referrerCode: ref || undefined }),
      });
      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setPosition(data.position);
        setReferralCode(data.referralCode);
        setTotalSignups(data.totalSignups);
        setMessage(`You're #${data.position} on the list!`);
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  };

  const shareUrl = referralCode ? `https://waitlistwiz.vercel.app/w/${slug}?ref=${referralCode}` : "";
  const shareText = `I'm #${position} on the waitlist! Join me: `;

  if (loading) {
    return (
      <div style={{ background: "#0a0a0a", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
        <p style={{ opacity: 0.5 }}>Loading...</p>
      </div>
    );
  }

  return (
    <div style={{ background: theme.bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "system-ui, -apple-system, sans-serif", color: theme.text }}>
      <div style={{ maxWidth: 520, width: "100%", padding: "2rem", textAlign: "center" }}>
        {/* Logo */}
        <div style={{ marginBottom: "2rem" }}>
          <span style={{ fontSize: "2.5rem" }}>⚡</span>
          <h1 style={{ fontSize: "1.2rem", fontWeight: 700, letterSpacing: "-0.5px", opacity: 0.8, marginTop: "0.5rem" }}>
            WaitlistWiz
          </h1>
        </div>

        {status === "success" ? (
          <div style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(20px)", borderRadius: 24, padding: "2rem" }}>
            <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🎉</div>
            <h2 style={{ fontSize: "1.8rem", fontWeight: 800, marginBottom: "0.5rem" }}>{message}</h2>
            <p style={{ opacity: 0.8, marginBottom: "1.5rem" }}>
              You're in. Now get ahead — share your link and climb the ranks.
            </p>

            {shareUrl && (
              <div>
                <div style={{ background: "rgba(0,0,0,0.2)", borderRadius: 12, padding: "1rem", marginBottom: "1rem" }}>
                  <p style={{ fontSize: "0.85rem", opacity: 0.7, marginBottom: "0.5rem" }}>Your referral link:</p>
                  <p style={{ fontSize: "0.9rem", fontWeight: 600, wordBreak: "break-all" }}>{shareUrl}</p>
                </div>

                <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center", flexWrap: "wrap" }}>
                  <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
                     target="_blank" rel="noopener noreferrer"
                     style={{ padding: "0.6rem 1.2rem", borderRadius: 12, background: "rgba(255,255,255,0.2)", color: theme.text, textDecoration: "none", fontSize: "0.9rem", fontWeight: 600 }}>
                    𝕏 Tweet
                  </a>
                  <button
                    onClick={() => navigator.clipboard.writeText(shareUrl)}
                    style={{ padding: "0.6rem 1.2rem", borderRadius: 12, background: "rgba(255,255,255,0.2)", color: theme.text, border: "none", fontSize: "0.9rem", fontWeight: 600, cursor: "pointer" }}>
                    📋 Copy
                  </button>
                </div>

                <p style={{ marginTop: "1.5rem", fontSize: "0.85rem", opacity: 0.7 }}>
                  {totalSignups} people on the list · You're #{position}
                </p>
              </div>
            )}
          </div>
        ) : (
          <div style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(20px)", borderRadius: 24, padding: "2.5rem" }}>
            <h2 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "0.75rem", lineHeight: 1.2 }}>
              {config?.title || "Something Amazing is Coming"}
            </h2>
            <p style={{ fontSize: "1.05rem", opacity: 0.85, marginBottom: "2rem" }}>
              {config?.description || "Be the first to know when we launch. Join the waitlist below."}
            </p>

            {ref && (
              <p style={{ fontSize: "0.85rem", opacity: 0.7, marginBottom: "1rem" }}>
                🎁 You were referred by a friend — sign up to boost their spot!
              </p>
            )}

            <form onSubmit={handleSubmit}>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                style={{
                  width: "100%",
                  padding: "1rem 1.25rem",
                  borderRadius: 16,
                  border: "none",
                  fontSize: "1rem",
                  marginBottom: "0.75rem",
                  background: "rgba(255,255,255,0.95)",
                  color: "#333",
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />
              <button
                type="submit"
                disabled={status === "loading"}
                style={{
                  width: "100%",
                  padding: "1rem 1.25rem",
                  borderRadius: 16,
                  border: "none",
                  fontSize: "1rem",
                  fontWeight: 700,
                  cursor: status === "loading" ? "wait" : "pointer",
                  background: theme.text,
                  color: theme.accent,
                }}
              >
                {status === "loading" ? "Joining..." : "Join the Waitlist →"}
              </button>
            </form>

            {status === "error" && (
              <p style={{ marginTop: "1rem", fontSize: "0.9rem", opacity: 0.9, color: "#ffcccc" }}>
                {message}
              </p>
            )}

            {/* Stats */}
            <div style={{ marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid rgba(255,255,255,0.15)" }}>
              <p style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.25rem" }}>
                {totalSignups}
              </p>
              <p style={{ fontSize: "0.85rem", opacity: 0.6, marginBottom: "1rem" }}>
                people already on the list
              </p>

              {/* Leaderboard */}
              {leaderboard.length > 0 && (
                <div style={{ textAlign: "left" }}>
                  <p style={{ fontSize: "0.85rem", fontWeight: 700, marginBottom: "0.5rem", opacity: 0.8 }}>
                    🏆 Top Referrers
                  </p>
                  {leaderboard.map((r, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.5rem 0", fontSize: "0.8rem", opacity: 0.7 }}>
                      <span>
                        {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`} {r.maskedEmail}
                      </span>
                      <span style={{ fontWeight: 600 }}>{r.count} refs</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Footer */}
        <div style={{ marginTop: "2rem", opacity: 0.4, fontSize: "0.8rem" }}>
          <a href="/" style={{ color: theme.text, textDecoration: "none" }}>
            ⚡ Create your own waitlist with WaitlistWiz
          </a>
        </div>
      </div>
    </div>
  );
}
