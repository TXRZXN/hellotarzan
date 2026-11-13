import type React from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/shared/components/theme-provider";
import Navigation from "@/shared/components/navigation";
import type { Metadata } from "next";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hellotarzan.vercel.app"),
  applicationName: "Hello Tarzan",
  title: {
    default: "Hello Tarzan - Naruechat Buranasombat | Portfolio",
    template: "%s | Hello Tarzan",
  },
  description:
    "Software Systems Developer & Quantitative Trader, specialized in C#, Next.js, React, Flutter, and algorithmic trading strategies (Pine Script v5 & MQL5).",
  alternates: { canonical: "/" },
  openGraph: {
    siteName: "Hello Tarzan",
    type: "profile",
    url: "https://hellotarzan.vercel.app",
    title: "Hello Tarzan - Naruechat Buranasombat | Portfolio",
    description:
      "Software Systems Developer & Quantitative Trader, specialized in C#, Next.js, React, Flutter, and algorithmic trading strategies.",
    images: [
      {
        url: "https://hellotarzan.vercel.app/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Hello Tarzan - Naruechat Buranasombat | Portfolio",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Naruechat Buranasombat | Portfolio",
    description:
      "Software Systems Developer & Quantitative Trader, specialized in C#, Next.js, React, Flutter, and algorithmic trading strategies.",
    images: ["https://hellotarzan.vercel.app/og-image.jpg"],
  },
  robots: { index: true, follow: true },
  authors: [
    { name: "Naruechat Buranasombat", url: "https://hellotarzan.vercel.app" },
  ],
  keywords: [
    "Portfolio",
    "Naruechat Buranasombat",
    "Quantitative Trader",
    "Full Stack Developer",
    "Dart",
    "C#",
    "Next.js",
    "React",
    "Tailwind",
    "Flutter",
    "Pine Script",
    "MQL5",
    "Algorithmic Trading",
    "Hello Tarzan",
  ],
  other: {
    "profile:first_name": "Naruechat",
    "profile:last_name": "Buranasombat",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Hello Tarzan",
    url: "https://hellotarzan.vercel.app",
    jobTitle: "Software Systems Developer & Quantitative Trader",
    image: "https://hellotarzan.vercel.app/og-image.jpg",
    alternateName: "Hello Tarzan",
    sameAs: [
      "https://github.com/TXRZXN",
      "https://www.linkedin.com/in/naruechat-buranasombat/",
    ],
    knowsAbout: [
      "Next.js",
      "React",
      "TypeScript",
      "C#",
      "Flutter",
      "Pine Script",
      "MQL5",
      "Algorithmic Trading",
      "Tailwind CSS",
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Naruechat Buranasombat | Portfolio",
    url: "https://hellotarzan.vercel.app",
    inLanguage: "en-US",
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-screen bg-background text-foreground transition-colors relative selection:bg-emerald-500/25 selection:text-emerald-300">
            {/* Subtle Ambient Canopy Glow */}
            <div
              className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-40 dark:opacity-20"
              aria-hidden="true"
            >
              <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-emerald-500/15 blur-[120px] rounded-full" />
            </div>

            <Navigation />
            <main className="relative z-10 pt-16">{children}</main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
