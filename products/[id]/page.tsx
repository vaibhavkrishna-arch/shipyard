import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="detail-page">
      <Link href="/" className="back-link">← Back to collection</Link>
      <div className="detail-layout">
        <div className={`detail-art product-art ${product.accent}`}>
          <span className="detail-emoji" aria-hidden="true">{product.emoji}</span>
        </div>
        <section className="detail-copy">
          <p className="eyebrow">{product.category.toUpperCase()} · SHIPYARD SELECT</p>
          <h1>{product.name}</h1>
          <div className="detail-rating">★ {product.rating.toFixed(1)} <span>Customer rating</span></div>
          <p className="detail-description">{product.description}</p>
          <p className="detail-price">₹{product.price.toLocaleString("en-IN")}</p>
          <button className="hero-button" type="button">Add to bag <span>＋</span></button>
          <p className="detail-note">A little something to make every day better.</p>
        </section>
      </div>
    </main>
  );
}
