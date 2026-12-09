import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReviewsLoader from "../../components/ReviewsLoader";
import { getProduct, products } from "../../data/products";
import { withBase } from "../../lib/asset";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return { title: "Product not found — ShipYard" };
  }

  const title = `${product.name} — ${product.category} | ShipYard`;
  return {
    title,
    description: `${product.description} ₹${product.price.toLocaleString("en-IN")}.`,
    openGraph: {
      title,
      description: product.description,
      images: [{ url: withBase(product.image), width: 1000, height: 1000, alt: product.name }]
    }
  };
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
          <Image
            className="product-image"
            src={withBase(product.image)}
            alt={`${product.name} — ${product.category.toLowerCase()}`}
            fill
            priority
            sizes="(max-width: 700px) 88vw, 440px"
          />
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
      <ReviewsLoader productId={product.id} productName={product.name} rating={product.rating} />
    </main>
  );
}
