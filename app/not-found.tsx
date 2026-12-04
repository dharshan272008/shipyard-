
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>404 - Product Not Found</h1>

      <p>
        Sorry! The product you are looking for does not exist.
      </p>

      <Link href="/">Go Back Home</Link>
    </main>
  );
}
