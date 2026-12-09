"use client";

import { useMemo, useState } from "react";

type Review = {
  id: number;
  author: string;
  rating: number;
  date: string;
  text: string;
};

type ReviewsProps = {
  productName: string;
  productId: string;
  rating: number;
};

const AUTHORS = [
  "Aarav S.", "Meera K.", "Rohan P.", "Ananya R.", "Kabir D.", "Isha T.",
  "Vihaan M.", "Diya N.", "Arjun B.", "Sana H.", "Neel G.", "Tara V."
];

const TEMPLATES: { rating: number; text: string }[] = [
  { rating: 5, text: "Exactly what I was hoping for. The {p} feels well made and I reach for it every single day." },
  { rating: 5, text: "Great value. Setup took a minute and the {p} has been flawless since the first use." },
  { rating: 5, text: "Gifted this to a friend and they loved it. The {p} looks even better in person." },
  { rating: 4, text: "Really solid. The {p} does everything it promises, with only a couple of small quirks." },
  { rating: 4, text: "Comfortable, reliable and nicely designed. I would happily buy the {p} again." },
  { rating: 4, text: "Good quality for the price. Packaging was lovely and delivery was quick." },
  { rating: 3, text: "Decent overall. The {p} is fine for everyday use, though I expected a bit more polish." },
  { rating: 5, text: "Replaced my old one with the {p} and the difference is obvious. Highly recommended." }
];

// Deterministic pseudo-random so server/client and reloads always agree.
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function buildReviews(productId: string, productName: string, count = 48): Review[] {
  const seed = [...productId].reduce((acc, ch) => acc + ch.charCodeAt(0), 7);
  const rand = seeded(seed);
  return Array.from({ length: count }, (_, i) => {
    const t = TEMPLATES[Math.floor(rand() * TEMPLATES.length)];
    const day = Math.floor(rand() * 330);
    const d = new Date(Date.UTC(2026, 10, 30) - day * 86400000);
    return {
      id: i,
      author: AUTHORS[Math.floor(rand() * AUTHORS.length)],
      rating: t.rating,
      date: d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }),
      text: t.text.replace("{p}", productName),
    };
  });
}

type Filter = "all" | 5 | 4 | 3;

export default function Reviews({ productName, productId, rating }: ReviewsProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const [visible, setVisible] = useState(6);

  const reviews = useMemo(() => buildReviews(productId, productName), [productId, productName]);

  const distribution = useMemo(
    () => [5, 4, 3, 2, 1].map((star) => ({ star, count: reviews.filter((r) => r.rating === star).length })),
    [reviews]
  );

  const filtered = filter === "all" ? reviews : reviews.filter((r) => r.rating === filter);
  const shown = filtered.slice(0, visible);

  return (
    <section className="reviews" aria-labelledby="reviews-heading">
      <div className="reviews-head">
        <div>
          <p className="eyebrow">WHAT CUSTOMERS SAY</p>
          <h2 id="reviews-heading">Reviews</h2>
        </div>
        <div className="reviews-summary">
          <span className="reviews-score">{rating.toFixed(1)}</span>
          <span>
            ★★★★★
            <br />
            {reviews.length} reviews
          </span>
        </div>
      </div>

      <div className="reviews-bars" aria-label="Rating breakdown">
        {distribution.map(({ star, count }) => (
          <div className="reviews-bar" key={star}>
            <span>{star}★</span>
            <div className="reviews-bar-track">
              <div className="reviews-bar-fill" style={{ width: `${(count / reviews.length) * 100}%` }} />
            </div>
            <span>{count}</span>
          </div>
        ))}
      </div>

      <div className="reviews-controls" role="group" aria-label="Filter reviews">
        {(["all", 5, 4, 3] as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => {
              setFilter(f);
              setVisible(6);
            }}
          >
            {f === "all" ? "All" : `${f} stars`}
          </button>
        ))}
      </div>

      <ul className="review-list">
        {shown.map((r) => (
          <li className="review" key={r.id}>
            <div className="review-top">
              <span>
                {r.author}
                <span className="review-date">{r.date}</span>
              </span>
              <span className="rating">★ {r.rating}.0</span>
            </div>
            <p>{r.text}</p>
          </li>
        ))}
      </ul>

      {visible < filtered.length && (
        <button className="hero-button" type="button" onClick={() => setVisible((v) => v + 6)}>
          Show more reviews <span>＋</span>
        </button>
      )}
    </section>
  );
}
