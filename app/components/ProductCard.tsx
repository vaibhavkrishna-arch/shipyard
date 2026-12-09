import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/products";
import { withBase } from "../lib/asset";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link className="product-card" href={`/products/${product.id}`}>
      {/* Sized parent (aspect-ratio + position: relative) reserves the space,
          so `fill` images cause no layout shift. */}
      <div className={`product-art ${product.accent}`}>
        {product.badge && <span className="badge">{product.badge}</span>}
        <Image
          className="product-image"
          src={withBase(product.image)}
          alt={`${product.name} — ${product.category.toLowerCase()}`}
          fill
          sizes="(max-width: 390px) 100vw, (max-width: 700px) 50vw, 290px"
        />
      </div>
      <div className="product-info">
        <div className="product-meta">
          <span>{product.category}</span>
          <span className="rating">★ {product.rating.toFixed(1)}</span>
        </div>
        <div className="product-title-row">
          <h2>{product.name}</h2>
          <span className="price">₹{product.price.toLocaleString("en-IN")}</span>
        </div>
        <span className="view-link">View product <span aria-hidden="true">↗</span></span>
      </div>
    </Link>
  );
}
