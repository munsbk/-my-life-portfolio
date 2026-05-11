import Navbar from "@/components/Navbar";
import PageTransition from "@/components/PageTransition";
import Providers from "./providers";

import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://your-domain.vercel.app"),

  title: {
    default: "Mohammad Kawsar | Portfolio",
    template: "%s | Mohammad Kawsar",
  },

  description:
    "Personal portfolio of Mohammad Kawsar showcasing projects, research, publications, achievements, and life journey.",

  keywords: [
    "Mohammad Kawsar",
    "Portfolio",
    "AI",
    "Computer Vision",
    "Embedded Systems",
    "Research",
    "Projects",
    "Deep Learning",
    "Next.js Portfolio",
  ],

  authors: [
    {
      name: "Mohammad Kawsar",
    },
  ],

  creator: "Mohammad Kawsar",

  openGraph: {
    title: "Mohammad Kawsar | Portfolio",
    description:
      "Explore projects, research, publications, achievements, and personal journey.",
    url: "https://your-domain.vercel.app",
    siteName: "Mohammad Kawsar Portfolio",

    images: [
      {
        url: "/profile.jpg",
        width: 1200,
        height: 630,
        alt: "Mohammad Kawsar Portfolio",
      },
    ],

    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Mohammad Kawsar | Portfolio",
    description:
      "Explore projects, research, publications, achievements, and personal journey.",
    images: ["/profile.jpg"],
  },

  icons: {
    icon: "/icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#7c3aed",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#050505] dark:text-white">
        <Providers>
          <Navbar />

          <main className="flex-1 overflow-x-hidden">
            <PageTransition>{children}</PageTransition>
          </main>
        </Providers>
      </body>
    </html>
  );
}