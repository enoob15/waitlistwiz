import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WaitlistWiz — Launch viral waitlists in 60 seconds",
  description: "Beautiful waitlist pages with built-in referral tracking. No database required. Free to start.",
  openGraph: {
    title: "WaitlistWiz — Launch viral waitlists in 60 seconds",
    description: "Beautiful waitlist pages with built-in referral tracking. No database required. Free to start.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>{children}</body>
    </html>
  );
}