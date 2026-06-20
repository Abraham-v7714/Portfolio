import type { Metadata } from "next";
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
  title: "Abraham | Full Stack Developer",
  description:
    "I build fast, modern, and scalable web applications that help businesses grow and succeed online. Specializing in Next.js, React, and TypeScript.",
  keywords: [
    "Full Stack Developer",
    "Web Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Freelance Developer",
    "Abraham",
    "Portfolio",
  ],
  authors: [{ name: "Abraham" }],
  creator: "Abraham",
  metadataBase: new URL("https://abraham-dev.vercel.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Abraham | Full Stack Developer",
    description:
      "I build fast, modern, and scalable web applications that help businesses grow and succeed online.",
    siteName: "Abraham — Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abraham | Full Stack Developer",
    description:
      "I build fast, modern, and scalable web applications that help businesses grow and succeed online.",
  },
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
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
