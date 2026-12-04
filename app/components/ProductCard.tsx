
import Link from "next/link";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`} className="product-card">
      <img src={product.image} alt={product.name} />

      <div className="product-info">
        <h2>{product.name}</h2>
        <p>{product.category}</p>
        <h3>₹{product.price}</h3>
        <span>View Product →</span>
      </div>
    </Link>
  );
}
