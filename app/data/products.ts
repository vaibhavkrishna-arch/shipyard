export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  rating: number;
  badge?: string;
  emoji: string;
  accent: string;
  image: string;
};

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    price: 2499,
    category: "Audio",
    description: "Lightweight wireless headphones with rich sound, soft ear cushions, and all-day battery life.",
    rating: 4.8,
    badge: "Bestseller",
    emoji: "🎧",
    accent: "lavender",
    image: "/products/wave-runner.webp"
  },
  {
    id: "orbit-watch",
    name: "Orbit Watch",
    price: 3999,
    category: "Wearables",
    description: "A clean everyday watch design with useful smart features and a comfortable all-day strap.",
    rating: 4.6,
    badge: "Popular",
    emoji: "⌚",
    accent: "mint",
    image: "/products/orbit-watch.webp"
  },
  {
    id: "cloud-speaker",
    name: "Cloud Speaker",
    price: 1899,
    category: "Audio",
    description: "A compact Bluetooth speaker that fills your room with balanced sound and deep bass.",
    rating: 4.7,
    emoji: "🔊",
    accent: "peach",
    image: "/products/cloud-speaker.webp"
  },
  {
    id: "pixel-buds",
    name: "Pixel Buds",
    price: 1599,
    category: "Audio",
    description: "Pocket-sized wireless earbuds designed for clear calls, focused listening, and easy travel.",
    rating: 4.5,
    emoji: "🎵",
    accent: "sky",
    image: "/products/pixel-buds.webp"
  },
  {
    id: "nova-camera",
    name: "Nova Camera",
    price: 7299,
    category: "Photography",
    description: "Capture everyday moments with a simple point-and-shoot camera and crisp, vibrant results.",
    rating: 4.9,
    badge: "New",
    emoji: "📷",
    accent: "lemon",
    image: "/products/nova-camera.webp"
  },
  {
    id: "swift-keyboard",
    name: "Swift Keyboard",
    price: 2899,
    category: "Accessories",
    description: "A compact mechanical keyboard with satisfying tactile keys and a minimal desk-friendly profile.",
    rating: 4.7,
    emoji: "⌨️",
    accent: "rose",
    image: "/products/swift-keyboard.webp"
  },
  {
    id: "arc-backpack",
    name: "Arc Backpack",
    price: 2199,
    category: "Lifestyle",
    description: "A versatile everyday backpack with smart storage for your laptop, books, and daily essentials.",
    rating: 4.6,
    emoji: "🎒",
    accent: "mint",
    image: "/products/arc-backpack.webp"
  },
  {
    id: "pulse-controller",
    name: "Pulse Controller",
    price: 3499,
    category: "Gaming",
    description: "A comfortable wireless controller built for responsive gameplay and long gaming sessions.",
    rating: 4.8,
    emoji: "🎮",
    accent: "lavender",
    image: "/products/pulse-controller.webp"
  }
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
