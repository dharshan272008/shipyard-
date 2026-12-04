
import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`} className="product-card">
      <Image
        src={product.image}
        alt={product.name}
        width={460}
        height={345}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        style={{ width: "100%", height: "auto" }}
      />

      <div className="product-info">
        <h2>{product.name}</h2>
        <p>{product.category}</p>
        <h3>₹{product.price}</h3>
        <span>View Product →</span>
      </div>
    </Link>
  );
}
