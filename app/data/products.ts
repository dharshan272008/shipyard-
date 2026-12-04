
export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
};

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    price: 1299,
    category: "Footwear",
    description: "Comfortable running shoes for everyday use.",
    image: "https://placehold.co/400x300?text=Wave+Runner"
  },
  {
    id: "ocean-watch",
    name: "Ocean Watch",
    price: 2499,
    category: "Accessories",
    description: "A stylish watch inspired by the ocean.",
    image: "https://placehold.co/400x300?text=Ocean+Watch"
  },
  {
    id: "sky-backpack",
    name: "Sky Backpack",
    price: 999,
    category: "Bags",
    description: "A lightweight backpack for daily travel.",
    image: "https://placehold.co/400x300?text=Sky+Backpack"
  },
  {
    id: "cloud-headphones",
    name: "Cloud Headphones",
    price: 1899,
    category: "Electronics",
    description: "Enjoy clear and quality sound.",
    image: "https://placehold.co/400x300?text=Headphones"
  },
  {
    id: "urban-jacket",
    name: "Urban Jacket",
    price: 2199,
    category: "Clothing",
    description: "A modern jacket for everyday wear.",
    image: "https://placehold.co/400x300?text=Urban+Jacket"
  },
  {
    id: "swift-bottle",
    name: "Swift Bottle",
    price: 499,
    category: "Lifestyle",
    description: "A reusable water bottle.",
    image: "https://placehold.co/400x300?text=Swift+Bottle"
  }
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
