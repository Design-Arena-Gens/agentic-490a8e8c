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
  title: "Agentic Codebase Upgrades",
  description:
    "Transform and extend existing products with dedicated modernization, feature delivery, and technical debt elimination services.",
  openGraph: {
    title: "Agentic Codebase Upgrades",
    description:
      "Transform and extend existing products with dedicated modernization, feature delivery, and technical debt elimination services.",
    type: "website",
    locale: "en_US",
    url: "https://agentic-490a8e8c.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "Agentic Codebase Upgrades",
    description:
      "Transform and extend existing products with dedicated modernization, feature delivery, and technical debt elimination services.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
