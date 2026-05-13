import type { Metadata } from "next";
import { FirebaseAnalyticsProvider } from "@/components/providers/firebase-analytics-provider";
import { ToasterProvider } from "@/components/providers/toaster-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "AtomPath AI | Smart Adaptive LMS",
  description:
    "An integrated smart adaptive learning management system for personalized learning paths, instructor insights, and admin intelligence.",
  keywords: [
    "adaptive LMS",
    "atomcamp",
    "AI learning path",
    "hackathon",
    "student analytics"
  ]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <FirebaseAnalyticsProvider />
        <ToasterProvider />
        {children}
      </body>
    </html>
  );
}
