"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  return (
    <div style={{ fontFamily: "system-ui, -apple-system, sans-serif", minHeight: "100vh", background: "#0a0a0a", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ maxWidth: 480, textAlign: "center", padding: "2rem" }}>
        <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>✅</div>
        <h1 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "1rem" }}>
          Payment Successful!
        </h1>
        <p style={{ opacity: 0.7, marginBottom: "2rem", fontSize: "1.1rem" }}>
          Your WaitlistWiz subscription is now active. You can create unlimited waitlists and enjoy premium features.
        </p>
        {sessionId && (
          <p style={{ fontSize: "0.8rem", opacity: 0.4, marginBottom: "2rem" }}>
            Session ID: {sessionId.slice(0, 20)}...
          </p>
        )}
        <a href="/" style={{ display: "inline-block", padding: "1rem 2rem", borderRadius: 16, background: "#667eea", color: "#fff", textDecoration: "none", fontWeight: 700 }}>
          Back to Dashboard →
        </a>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#0a0a0a" }} />}>
      <SuccessContent />
    </Suspense>
  );
}
