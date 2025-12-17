import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "YourGoals - Zero Chance of Quitting",
    template: "%s | YourGoals",
  },
  description: "The goal completion engine backed by science, psychology, and AI. Achieve your dreams with our proven methodology.",
  applicationName: "YourGoals",
  authors: [{ name: "YourGoals Team" }],
  generator: "Next.js",
  keywords: ["goals", "productivity", "AI", "psychology", "habit tracking", "personal development"],
  referrer: "origin-when-cross-origin",
  creator: "YourGoals Inc.",
  publisher: "YourGoals Inc.",
  metadataBase: new URL("https://yourgoals.com"), // Replace with actual domain when known
  openGraph: {
    title: "YourGoals - Zero Chance of Quitting",
    description: "The goal completion engine backed by science, psychology, and AI.",
    url: "https://yourgoals.com",
    siteName: "YourGoals",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "YourGoals - Zero Chance of Quitting",
    description: "The goal completion engine backed by science, psychology, and AI.",
    creator: "@yourgoals", // Replace with actual handle
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png" },
    ],
    other: [
      {
        rel: "icon",
        url: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        rel: "icon",
        url: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  },
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            forcedTheme="dark"
            enableSystem={false}
            disableTransitionOnChange
      >
        {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
