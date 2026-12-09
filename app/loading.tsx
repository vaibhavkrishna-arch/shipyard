export default function Loading() {
  return (
    <main className="detail-page" role="status" aria-live="polite" aria-label="Loading">
      <div className="skeleton-line" style={{ width: 160 }} />
      <div className="detail-layout">
        <div className="detail-art skeleton-card" style={{ aspectRatio: "1 / 1", height: "auto" }} />
        <div>
          <div className="skeleton-line" style={{ width: "40%" }} />
          <div className="skeleton-line" style={{ width: "80%", height: 40, margin: "18px 0" }} />
          <div className="skeleton-line" style={{ width: "100%" }} />
          <div className="skeleton-line" style={{ width: "90%" }} />
          <div className="skeleton-line" style={{ width: "30%", height: 28, marginTop: 24 }} />
        </div>
      </div>
    </main>
  );
}
