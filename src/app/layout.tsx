import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/constants";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "TMP Travel — Explore Vietnam, Book Your Journey",
    template: "%s | TMP Travel",
  },
  description:
    "Book Vietnam tours, airport transfers and private cars with a driver. Mui Ne Jeep Tour, Cu Chi Tunnels, Mekong Delta and more — TMP Travel.",
  alternates: {
    languages: {
      en: "/en",
      vi: "/vi",
    },
  },
  openGraph: {
    type: "website",
    siteName: "TMP Travel",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
