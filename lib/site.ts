import type { Metadata } from "next";

export const siteConfig = {
  name: "Muscularity Fitness",
  description:
    "Luxury performancewear engineered for motion, built with a premium liquid glass storefront experience.",
  url: "https://muscularity-fitness.vercel.app",
};

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Muscularity Fitness | Elevated Performancewear",
    template: "%s | Muscularity Fitness",
  },
  description: siteConfig.description,
  openGraph: {
    title: "Muscularity Fitness | Elevated Performancewear",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [
      {
        url: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1400&q=80",
        width: 1400,
        height: 900,
        alt: "Muscularity Fitness luxury performancewear campaign",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muscularity Fitness | Elevated Performancewear",
    description: siteConfig.description,
  },
  keywords: [
    "luxury activewear",
    "fitness apparel",
    "gym clothing",
    "premium ecommerce",
    "liquid glass ui",
  ],
};
