import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShipYard — Good things. Better living.",
  description: "Thoughtfully picked essentials for work, play, and everything in between."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link href="/" className="brand" aria-label="ShipYard home">
            <span className="brand-mark">S</span> shipyard<span className="brand-period">.</span>
          </Link>
          <span className="header-note">A considered collection of everyday goods</span>
          <a className="header-link" href="/#catalog">Shop collection ↗</a>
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
