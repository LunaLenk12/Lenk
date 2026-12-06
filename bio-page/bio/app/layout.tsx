import "./globals.css";
import type { Metadata } from "next";
import { Syne, Space_Grotesk, Cormorant_Garamond } from "next/font/google";

const head = Syne({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-head" });
const body = Space_Grotesk({ subsets: ["latin"], variable: "--font-body" });
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], style: ["normal", "italic"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "Lenk",
  description: "Lenk — links",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${head.variable} ${body.variable} ${serif.variable}`}>{children}</body>
    </html>
  );
}
