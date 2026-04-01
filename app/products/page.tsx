import type { Metadata } from "next";

import { ProductCatalog } from "@/components/commerce/product-catalog";
import { products } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Shop",
  description: "Explore premium activewear collections with advanced filters and luxury visual polish.",
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 md:px-6">
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Product Listing Page</p>
        <h1 className="font-display text-5xl font-semibold tracking-tight md:text-6xl">
          Shop the performance edit
        </h1>
        <p className="max-w-2xl text-sm leading-7 text-foreground/68 md:text-base">
          Filter by price, size, category, and color. Toggle between a visual grid and detail-rich
          list view depending on intent.
        </p>
      </div>
      <ProductCatalog products={products} />
    </div>
  );
}
