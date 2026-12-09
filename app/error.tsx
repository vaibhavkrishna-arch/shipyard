"use client";

import { useEffect } from "react";
import Link from "next/link";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="not-found" role="alert">
      <p className="eyebrow">SOMETHING WENT WRONG</p>
      <div className="not-found-icon">🌧️</div>
      <h1>We hit a snag.</h1>
      <p>Something unexpected happened while loading this page. Please try again.</p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
        <button className="hero-button" type="button" onClick={() => reset()}>
          Try again <span>↻</span>
        </button>
        <Link className="hero-button" href="/">Back to the collection <span>→</span></Link>
      </div>
    </main>
  );
}
