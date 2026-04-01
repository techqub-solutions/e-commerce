import type { Athlete, Collection, Order, Product, Profile, Testimonial } from "@/lib/types";

export const products: Product[] = [
  {
    id: "p1",
    slug: "aero-knit-oversized-tee",
    name: "Aero Knit Oversized Tee",
    collection: "Men",
    category: "Oversized Tee",
    price: 68,
    originalPrice: 84,
    description:
      "A draped training tee with cooling yarns, laser-cut venting, and a silhouette tuned for strength sessions and everyday wear.",
    tagline: "Airy structure. Luxury recovery fit.",
    colors: ["Obsidian", "Stone", "Ice Blue"],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.9,
    reviewCount: 184,
    stock: 42,
    featured: true,
    trending: true,
    images: [
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506629905607-92b5b94b1399?auto=format&fit=crop&w=1200&q=80",
    ],
    badges: ["Best Seller", "4-Way Stretch"],
    materials: ["Cooling knit blend", "Antimicrobial finish", "Laser-cut ventilation"],
    benefits: ["Relaxed luxury fit", "Sweat dispersion", "No-chafe seams"],
  },
  {
    id: "p2",
    slug: "pulse-form-compression-top",
    name: "Pulse Form Compression Top",
    collection: "Men",
    category: "Compression",
    price: 92,
    description:
      "Second-skin compression designed to stabilize under load while retaining an elevated studio-to-street look.",
    tagline: "Locked-in support with sculpted polish.",
    colors: ["Graphite", "Bone"],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.8,
    reviewCount: 132,
    stock: 36,
    featured: false,
    trending: true,
    images: [
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80",
    ],
    badges: ["Performance Fit", "Compression"],
    materials: ["High-gauge elastane", "Body-mapped panels", "Quick-dry yarn"],
    benefits: ["Muscle support", "Zero ride-up hem", "Studio-ready finish"],
  },
  {
    id: "p3",
    slug: "nova-sculpt-leggings",
    name: "Nova Sculpt Leggings",
    collection: "Women",
    category: "Leggings",
    price: 98,
    originalPrice: 118,
    description:
      "Soft-touch leggings with contour panelling, hidden waistband storage, and a premium matte finish built for movement.",
    tagline: "Compression where it matters. Comfort everywhere else.",
    colors: ["Espresso", "Rose Quartz", "Onyx"],
    sizes: ["XS", "S", "M", "L"],
    rating: 5,
    reviewCount: 276,
    stock: 55,
    featured: true,
    trending: true,
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80&sat=-10",
      "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1200&q=80",
    ],
    badges: ["Sculpt Fit", "Hidden Pocket"],
    materials: ["Peached interlock", "Bonded waistband", "Moisture transfer lining"],
    benefits: ["Contour shaping", "Squat-proof opacity", "Second-skin softness"],
  },
  {
    id: "p4",
    slug: "elevate-studio-jacket",
    name: "Elevate Studio Jacket",
    collection: "Women",
    category: "Jacket",
    price: 124,
    description:
      "A fitted layer with stretch rib panelling and metallic trim details for cool-weather commutes and recovery sessions.",
    tagline: "The polished layer between training and city life.",
    colors: ["Cloud", "Slate"],
    sizes: ["XS", "S", "M", "L"],
    rating: 4.7,
    reviewCount: 98,
    stock: 22,
    featured: true,
    trending: false,
    images: [
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80",
    ],
    badges: ["Limited Drop", "Commute Ready"],
    materials: ["Double-knit shell", "Rib mobility panels", "Brushed interior"],
    benefits: ["Streamlined warmth", "Luxury detailing", "Everyday versatility"],
  },
  {
    id: "p5",
    slug: "stride-run-shorts",
    name: "Stride Run Shorts",
    collection: "Men",
    category: "Shorts",
    price: 74,
    description:
      "Featherweight shorts with split hems, bonded pockets, and reflective edge detailing for late-evening sessions.",
    tagline: "Fast cut. Quiet confidence.",
    colors: ["Ink", "Mist"],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.8,
    reviewCount: 121,
    stock: 64,
    featured: false,
    trending: true,
    images: [
      "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1584863231364-2edc166de576?auto=format&fit=crop&w=1200&q=80",
    ],
    badges: ["Runner Favorite", "Reflective"],
    materials: ["Ultra-light shell", "Air mesh liner", "Bonded seams"],
    benefits: ["Zero distraction fit", "Secure pocketing", "Fast-dry comfort"],
  },
  {
    id: "p6",
    slug: "atlas-training-duffel",
    name: "Atlas Training Duffel",
    collection: "Accessories",
    category: "Bag",
    price: 138,
    description:
      "A structured gym duffel with shoe compartment, matte hardware, and water-resistant fabrication for premium carry.",
    tagline: "Your daily kit, elevated.",
    colors: ["Black Sand", "Titanium"],
    sizes: ["One Size"],
    rating: 4.9,
    reviewCount: 87,
    stock: 28,
    featured: true,
    trending: false,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80",
    ],
    badges: ["Travel Ready", "Water Resistant"],
    materials: ["Ballistic nylon", "Metal zipper hardware", "Padded strap"],
    benefits: ["Dedicated shoe bay", "Structured silhouette", "Organized carry"],
  },
  {
    id: "p7",
    slug: "halo-seamless-bra",
    name: "Halo Seamless Bra",
    collection: "Women",
    category: "Compression",
    price: 62,
    description:
      "A seamless support bra with soft compression, removable pads, and tonal gloss detailing for studio confidence.",
    tagline: "Invisible feel, visible structure.",
    colors: ["Moonstone", "Mulberry", "Black"],
    sizes: ["XS", "S", "M", "L"],
    rating: 4.9,
    reviewCount: 194,
    stock: 49,
    featured: false,
    trending: true,
    images: [
      "https://images.unsplash.com/photo-1506629905607-92b5b94b1399?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80&sat=-20",
      "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1200&q=80&sat=-10",
    ],
    badges: ["Studio Essential", "Seamless"],
    materials: ["Seamless rib knit", "Soft compression yarn", "Removable cups"],
    benefits: ["Smooth under layers", "Low-bounce support", "Comfort-focused stretch"],
  },
  {
    id: "p8",
    slug: "lumen-recovery-hoodie",
    name: "Lumen Recovery Hoodie",
    collection: "Accessories",
    category: "Jacket",
    price: 112,
    description:
      "Plush recovery fleece with a sculpted hood and relaxed drape, made to transition from session to reset mode.",
    tagline: "Post-lift luxury in motion.",
    colors: ["Ash", "Midnight"],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.8,
    reviewCount: 143,
    stock: 31,
    featured: true,
    trending: true,
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=1200&q=80",
    ],
    badges: ["Soft Touch", "Recovery Wear"],
    materials: ["Heavyweight fleece", "Double-faced hood", "Brushed cotton blend"],
    benefits: ["Premium drape", "Warm without bulk", "Recovery-day comfort"],
  },
];

export const collections: Collection[] = [
  {
    id: "men",
    title: "Men",
    href: "/products?category=Men",
    description: "Performance layers, oversized fits, and engineered staples for heavy training blocks.",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
    accent: "from-cyan-400/40 via-white/10 to-transparent",
  },
  {
    id: "women",
    title: "Women",
    href: "/products?category=Women",
    description: "Sculpted essentials designed for lift days, sprint intervals, and refined recovery.",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
    accent: "from-fuchsia-400/35 via-white/10 to-transparent",
  },
  {
    id: "accessories",
    title: "Accessories",
    href: "/products?category=Accessories",
    description: "Travel-ready bags, layers, and accessories that finish the uniform with intent.",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
    accent: "from-amber-300/40 via-white/10 to-transparent",
  },
];

export const athletes: Athlete[] = [
  {
    id: "a1",
    name: "Mila Hart",
    specialty: "Hybrid Strength",
    stat: "7x podium finisher",
    image:
      "https://images.unsplash.com/photo-1549570652-97324981a6fd?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "a2",
    name: "Noah Vale",
    specialty: "Performance Conditioning",
    stat: "VO2 max 63",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "a3",
    name: "Zara Quinn",
    specialty: "Pilates + Run Club",
    stat: "212k loyal community",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Sophie M.",
    role: "Strength coach",
    quote:
      "Muscularity Fitness feels like the kind of brand you discover in a luxury hotel gym and never want to leave behind.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Ethan R.",
    role: "Run club founder",
    quote:
      "The fit is sharp, the fabrics recover beautifully, and the entire shopping experience feels premium from first click.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Ariana K.",
    role: "Pilates instructor",
    quote:
      "Everything looks editorial without sacrificing technical performance. It feels more like fashion-grade sportswear.",
    rating: 5,
  },
];

export const orders: Order[] = [
  {
    id: "VL-20391",
    status: "Delivered",
    total: 236,
    items: 3,
    placedAt: "Mar 14, 2026",
  },
  {
    id: "VL-20418",
    status: "Packed",
    total: 124,
    items: 1,
    placedAt: "Mar 21, 2026",
  },
  {
    id: "VL-20492",
    status: "Processing",
    total: 210,
    items: 2,
    placedAt: "Mar 28, 2026",
  },
];

export const profile: Profile = {
  name: "Avery Cole",
  email: "avery@muscularityfitness.com",
  tier: "Black Label",
  points: 2840,
  preferredMode: "System",
};

export function getFeaturedProducts() {
  return products.filter((product) => product.featured);
}

export function getTrendingProducts() {
  return products.filter((product) => product.trending);
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(productId: string) {
  const anchor = products.find((product) => product.id === productId);

  if (!anchor) {
    return products.slice(0, 4);
  }

  return products
    .filter((product) => product.id !== productId)
    .filter(
      (product) =>
        product.collection === anchor.collection ||
        product.category === anchor.category ||
        product.badges.some((badge) => anchor.badges.includes(badge)),
    )
    .slice(0, 4);
}

export function getRecommendedProducts(productId: string) {
  const anchor = products.find((product) => product.id === productId);

  if (!anchor) {
    return products.slice(0, 3);
  }

  return products
    .filter((product) => product.id !== productId)
    .map((product) => ({
      product,
      score:
        (product.collection === anchor.collection ? 3 : 0) +
        (product.category === anchor.category ? 2 : 0) +
        product.badges.filter((badge) => anchor.badges.includes(badge)).length +
        product.colors.filter((color) => anchor.colors.includes(color)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((entry) => entry.product);
}
