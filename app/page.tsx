
import type { Metadata } from "next";
import { products } from "./data/products";
import ProductCard from "./components/ProductCard";

export const metadata: Metadata = {
  title: "ShipYard: Gear for everyday adventures",
  description:
    "Browse footwear, accessories, bags, electronics, and more in the ShipYard catalog.",
};

export default function Home() {
  return (
    <main className="container">

      <header className="hero">
        <h1>ShipYard</h1>
        <p>Discover products made for your everyday life.</p>
      </header>

      <h2 className="section-title">Our Products</h2>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>

    </main>
  );
}
