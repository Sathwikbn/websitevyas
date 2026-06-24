import type { Metadata } from "next";
import "./globals.css";
import CursorGlow from "./components/CursorGlow";

export const metadata: Metadata = {
  title: "Vyas — Law at the Speed of Logic",
  description: "Vyas turns the scattered mess of legal work — PDFs, WhatsApp instructions, and senior knowledge — into a single, searchable, intelligent system for Indian law firms.",
  keywords: "legal AI, law firm software, M&A intelligence, contract analysis, legal tech India",
  openGraph: {
    title: "Vyas — Law at the Speed of Logic",
    description: "Legal intelligence for the next generation of Indian law firms.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500;1,700&family=Manrope:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CursorGlow />
        {children}
      </body>
    </html>
  );
}
