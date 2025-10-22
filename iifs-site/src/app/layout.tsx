import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  display: "swap",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  display: "swap",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-1b6808f2.vercel.app"),
  title: {
    default: "IIFS | Indian Institute of Future Skills",
    template: "%s · IIFS",
  },
  description:
    "IIFS is India’s flagship institute for AI-native, future-ready learning. Learn next-gen skills with adaptive cohorts, industry mentorship, and real-world projects.",
  keywords: [
    "AI education",
    "future skills",
    "Indian Institute of Future Skills",
    "IIFS",
    "Indian education transformation",
    "upskilling",
  ],
  creator: "IIFS",
  openGraph: {
    title: "IIFS · Indian Institute of Future Skills",
    description:
      "Transforming Indian education with AI-native learning journeys, adaptive cohorts, and industry-grade mentorship.",
    url: "https://agentic-1b6808f2.vercel.app",
    siteName: "IIFS",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IIFS · Indian Institute of Future Skills",
    description:
      "A national platform reimagining how India learns with AI-native, industry connected programs.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-background text-foreground antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
