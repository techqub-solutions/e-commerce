export type Product = {
  id: string;
  slug: string;
  name: string;
  collection: "Men" | "Women" | "Accessories";
  category: "Oversized Tee" | "Compression" | "Leggings" | "Shorts" | "Bag" | "Jacket";
  price: number;
  originalPrice?: number;
  description: string;
  tagline: string;
  colors: string[];
  sizes: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  featured: boolean;
  trending: boolean;
  images: string[];
  badges: string[];
  materials: string[];
  benefits: string[];
};

export type CartItem = {
  cartKey: string;
  productId: string;
  name: string;
  slug: string;
  image: string;
  price: number;
  color: string;
  size: string;
  quantity: number;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
};

export type Athlete = {
  id: string;
  name: string;
  specialty: string;
  stat: string;
  image: string;
};

export type Collection = {
  id: string;
  title: string;
  href: string;
  description: string;
  image: string;
  accent: string;
};

export type Order = {
  id: string;
  status: "Processing" | "Packed" | "Delivered";
  total: number;
  items: number;
  placedAt: string;
};

export type Profile = {
  name: string;
  email: string;
  tier: string;
  points: number;
  preferredMode: "Dark" | "Light" | "System";
};
