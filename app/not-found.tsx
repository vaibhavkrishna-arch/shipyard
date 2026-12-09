import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">404 · WRONG TURN</p>
      <div className="not-found-icon">🧭</div>
      <h1>This item is off the map.</h1>
      <p>We couldn’t find the product you were looking for. It may have sailed away.</p>
      <Link className="hero-button" href="/">Back to the collection <span>→</span></Link>
    </main>
  );
}
