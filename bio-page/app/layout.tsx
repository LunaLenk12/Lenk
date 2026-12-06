import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lenk",
  description: "Lenk — links",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,500&family=Space+Grotesk&family=Syne:wght@800&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
