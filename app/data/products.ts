export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  tagline: string;
  description: string;
  image: string;
  accent: string;
  emoji: string;
  specs: string[];
};

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    price: 1299,
    category: "Footwear",
    tagline: "Light on your feet, ready for every mile.",
    description: "Comfortable running shoes built for everyday movement.",
    image: "/products/wave-runner.svg",
    accent: "#d9f3f0",
    emoji: "👟",
    specs: ["Breathable knit upper", "Cushioned foam sole", "Everyday running fit"],
  },
  {
    id: "ocean-watch",
    name: "Ocean Watch",
    price: 2499,
    category: "Accessories",
    tagline: "A little adventure, right on your wrist.",
    description: "A durable, easy-to-read watch inspired by the ocean.",
    image: "/products/ocean-watch.svg",
    accent: "#dce9f7",
    emoji: "⌚",
    specs: ["Water-resistant design", "Comfortable silicone strap", "Clear analog dial"],
  },
  {
    id: "sky-backpack",
    name: "Sky Backpack",
    price: 999,
    category: "Bags",
    tagline: "Room for the day, light for the journey.",
    description: "A lightweight backpack with practical storage for daily travel.",
    image: "/products/sky-backpack.svg",
    accent: "#e5e8fb",
    emoji: "🎒",
    specs: ["Padded shoulder straps", "Roomy main compartment", "Weather-ready fabric"],
  },
  {
    id: "cloud-headphones",
    name: "Cloud Headphones",
    price: 1899,
    category: "Electronics",
    tagline: "Your soundtrack, in its own little world.",
    description: "Comfortable over-ear headphones for clear sound all day.",
    image: "/products/cloud-headphones.svg",
    accent: "#eee5f8",
    emoji: "🎧",
    specs: ["Soft over-ear cushions", "Balanced stereo sound", "Foldable design"],
  },
  {
    id: "urban-jacket",
    name: "Urban Jacket",
    price: 2199,
    category: "Clothing",
    tagline: "A clean layer for wherever the day goes.",
    description: "A versatile everyday jacket with a modern, comfortable fit.",
    image: "/products/urban-jacket.svg",
    accent: "#f7e6dc",
    emoji: "🧥",
    specs: ["Lightweight outer shell", "Full-length front zipper", "Two zip pockets"],
  },
  {
    id: "swift-bottle",
    name: "Swift Bottle",
    price: 499,
    category: "Lifestyle",
    tagline: "Take a refreshing pause, wherever you are.",
    description: "A reusable bottle designed to keep hydration close at hand.",
    image: "/products/swift-bottle.svg",
    accent: "#e2f2dc",
    emoji: "🧴",
    specs: ["Reusable lightweight body", "Leak-resistant screw cap", "Easy-carry loop"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
