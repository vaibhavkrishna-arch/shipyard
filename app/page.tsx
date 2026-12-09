import type { Metadata } from "next";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export const metadata: Metadata = {
  title: "ShipYard — Shop the everyday collection",
  description:
    "Browse eight thoughtfully picked essentials — audio, wearables, cameras, keyboards, bags and more — for work, play, and everything in between."
};

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">THE EVERYDAY EDIT · VOL. 01</p>
          <h1>Good things.<br /><span>Better living.</span></h1>
          <p className="hero-description">
            Thoughtfully picked essentials for work, play, and everything in between.
            Find your next favourite.
          </p>
          <a className="hero-button" href="#catalog">Explore the collection <span>↓</span></a>
        </div>
        <div className="hero-art" aria-label="Featured headphones illustration">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <span>🎧</span>
          <p>MADE FOR<br />YOUR MOMENT</p>
        </div>
      </section>

      <section className="catalog" id="catalog">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CURATED FOR YOU</p>
            <h2>Explore the collection</h2>
          </div>
          <p className="item-count">{products.length} considered essentials</p>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
