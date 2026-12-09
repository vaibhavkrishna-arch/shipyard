import type { Metadata } from "next";
import Link from "next/link";
import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";

// Self-hosted by next/font at build time: no request to Google at runtime,
// no layout shift from font swapping.
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-dm-sans"
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-manrope"
});

export const metadata: Metadata = {
  // Resolves relative Open Graph image URLs; set NEXT_PUBLIC_SITE_URL when deploying (Part 3).
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "ShipYard — Good things. Better living.",
  description: "Thoughtfully picked essentials for work, play, and everything in between."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${manrope.variable}`}>
      <body>
        <header className="site-header">
          <Link href="/" className="brand" aria-label="ShipYard home">
            <span className="brand-mark">S</span> shipyard<span className="brand-period">.</span>
          </Link>
          <span className="header-note">A considered collection of everyday goods</span>
          <Link className="header-link" href="/#catalog">Shop collection ↗</Link>
        </header>
        {children}
        <footer className="site-footer">
          <span className="brand"><span className="brand-mark">S</span> shipyard<span className="brand-period">.</span></span>
          <span>Good things, thoughtfully gathered.</span>
          <span>© 2026 ShipYard</span>
        </footer>
      </body>
    </html>
  );
}
