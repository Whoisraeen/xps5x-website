import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://whoisraeen.github.io/xps5x-website"),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s — ${SITE.name}`,
  },
  description:
    "XPS5X is a clean-room, open-source PS5 compatibility layer for Windows, written in Rust. Native x86-64 execution, HLE Orbis OS layer, and a GNM-to-Vulkan graphics pipeline in development. Early alpha.",
  keywords: [
    "XPS5X",
    "PS5 emulator",
    "PS5 compatibility layer",
    "open source",
    "Rust",
    "Vulkan",
    "Windows",
  ],
  openGraph: {
    title: `${SITE.name} — ${SITE.tagline}`,
    description:
      "Clean-room, open-source PS5 compatibility layer for Windows, written in Rust. Early alpha — currently runs homebrew test binaries.",
    url: "https://whoisraeen.github.io/xps5x-website/",
    siteName: SITE.name,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${SITE.name} — ${SITE.tagline}`,
    description:
      "Clean-room, open-source PS5 compatibility layer for Windows, written in Rust. Early alpha.",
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
