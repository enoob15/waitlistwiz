"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";

function SuccessContent() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug") || "";
  const title = searchParams.get("title") || "Your Waitlist";
  const [copied, setCopied] = useState<"url" | "twitter" | "linkedin" | null>(null);

  const waitlistUrl = slug ? `${window.location.origin}/w/${slug}` : "";
  const twitterText = encodeURIComponent(`Check out our waitlist: ${waitlistUrl}`);
  const twitterUrl = `https://twitter.com/intent/tweet?text=${twitterText}`;
  const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(waitlistUrl)}`;

  function copyLink() {
    navigator.clipboard.writeText(waitlistUrl);
    setCopied("url");
    setTimeout(() => setCopied(null), 2000);
  }

  function copyTwitter() {
    navigator.clipboard.writeText(twitterUrl);
    setCopied("twitter");
    setTimeout(() => setCopied(null), 2000);
  }

  return (
    <div style={{ fontFamily: "system-ui, -apple-system, sans-serif", minHeight: "100vh", background: "#0a0a0a", color: "#fff" }}>
      <div style={{ maxWidth: 600, margin: "0 auto", padding: "4rem 1.5rem", textAlign: "center" }}>
        {/* Success Icon */}
        <div style={{ fontSize: "4rem", marginBottom: "1.5rem" }}>🎉</div>
        
        <h1 style={{ fontSize: "2.5rem", fontWeight: 900, letterSpacing: "-1px", marginBottom: "1rem" }}>
          Your waitlist is <span style={{ color: "#667eea" }}>live!</span>
        </h1>
        
        <p style={{ fontSize: "1.2rem", opacity: 0.7, marginBottom: "2.5rem" }}>
          {title} is ready to collect signups. Share your link below to start growing.
        </p>

        {/* Waitlist URL Card */}
        <div style={{
          background: "rgba(255,255,255,0.05)",
          borderRadius: 16,
          padding: "1.5rem",
          border: "1px solid rgba(255,255,255,0.1)",
          marginBottom: "2rem",
        }}>
          <p style={{ fontSize: "0.85rem", opacity: 0.5, marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "1px" }}>
            Your Waitlist URL
          </p>
          <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", flexWrap: "wrap" }}>
            <code style={{
              flex: 1,
              padding: "0.75rem 1rem",
              background: "rgba(0,0,0,0.3)",
              borderRadius: 12,
              fontSize: "0.95rem",
              color: "#667eea",
              wordBreak: "break-all",
              minWidth: 200,
            }}>
              {waitlistUrl}
            </code>
            <button
              onClick={copyLink}
              style={{
                padding: "0.75rem 1.25rem",
                borderRadius: 12,
                border: "none",
                background: "#667eea",
                color: "#fff",
                fontWeight: 700,
                cursor: "pointer",
                fontSize: "0.9rem",
                whiteSpace: "nowrap",
              }}
            >
              {copied === "url" ? "✓ Copied!" : "Copy"}
            </button>
          </div>
        </div>

        {/* Share Links */}
        <div style={{ marginBottom: "2rem" }}>
          <p style={{ fontSize: "0.85rem", opacity: 0.5, marginBottom: "1rem", textTransform: "uppercase", letterSpacing: "1px" }}>
            Share on Social Media
          </p>
          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href={twitterUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                padding: "0.75rem 1.5rem",
                borderRadius: 12,
                background: "rgba(29,161,242,0.15)",
                border: "1px solid rgba(29,161,242,0.3)",
                color: "#1da1f2",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: "0.95rem",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              𝕏 Share on Twitter
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                padding: "0.75rem 1.5rem",
                borderRadius: 12,
                background: "rgba(10,102,194,0.15)",
                border: "1px solid rgba(10,102,194,0.3)",
                color: "#0a66c2",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: "0.95rem",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              💼 Share on LinkedIn
            </a>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <a
            href={slug ? `/w/${slug}` : "/"}
            style={{
              padding: "1rem 2rem",
              borderRadius: 16,
              background: "#667eea",
              color: "#fff",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: "1.05rem",
            }}
          >
            View My Waitlist →
          </a>
          <a
            href="/"
            style={{
              padding: "1rem 2rem",
              borderRadius: 16,
              background: "rgba(255,255,255,0.1)",
              color: "#fff",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: "1.05rem",
            }}
          >
            Create Another
          </a>
        </div>

        {/* Tips */}
        <div style={{
          marginTop: "3rem",
          padding: "1.5rem",
          background: "rgba(102,126,234,0.08)",
          borderRadius: 16,
          border: "1px solid rgba(102,126,234,0.15)",
          textAlign: "left",
        }}>
          <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "0.75rem", color: "#667eea" }}>
            💡 Tips for a viral launch
          </h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, fontSize: "0.9rem", opacity: 0.7, lineHeight: 1.8 }}>
            <li>📌 Pin your waitlist link on your social profiles</li>
            <li>👥 Share in relevant communities and Discord servers</li>
            <li>🏆 Highlight the referral leaderboard to drive competition</li>
            <li>📧 Email your existing contacts with the link</li>
            <li>⏰ Post at peak hours (9-11am or 7-9pm in your timezone)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a0a", color: "#fff" }}>
        <p style={{ opacity: 0.5 }}>Loading…</p>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}