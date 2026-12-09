"use client";

import dynamic from "next/dynamic";

// Below the fold and comparatively heavy (data + filter/sort UI), so it lives in
// its own chunk and is fetched on demand. `ssr: false` is only allowed in a
// Client Component, which is why this wrapper is marked "use client".
const Reviews = dynamic(() => import("./Reviews"), {
  ssr: false,
  loading: () => (
    <div className="reviews-skeleton" role="status" aria-label="Loading reviews">
      <div className="skeleton-line" style={{ width: "30%" }} />
      <div className="skeleton-line" style={{ width: "18%", height: 28, marginBottom: 28 }} />
      <div className="skeleton-card" />
      <div className="skeleton-card" />
      <div className="skeleton-card" />
    </div>
  ),
});

export default Reviews;
