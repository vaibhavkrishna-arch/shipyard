import Link from "next/link";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link className="product-card" href={`/products/${product.id}`}>
      <div className={`product-art ${product.accent}`}>
        {product.badge && <span className="badge">{product.badge}</span>}
        <span className="product-emoji" aria-hidden="true">{product.emoji}</span>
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
