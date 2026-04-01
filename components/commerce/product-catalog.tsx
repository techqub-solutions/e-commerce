"use client";

import { LayoutGrid, Rows3, SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { ProductCard } from "@/components/commerce/product-card";
import { GlassCard } from "@/components/ui/glass-card";
import type { Product } from "@/lib/types";

type ProductCatalogProps = {
  products: Product[];
};

export function ProductCatalog({ products }: ProductCatalogProps) {
  const searchParams = useSearchParams();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sort, setSort] = useState(searchParams.get("sort") ?? "popular");
  const [priceCap, setPriceCap] = useState(150);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") ?? "All");
  const [selectedSize, setSelectedSize] = useState("All");
  const [selectedColor, setSelectedColor] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const nextCategory = searchParams.get("category");
    const nextSort = searchParams.get("sort");

    if (nextCategory) {
      setSelectedCategory(nextCategory);
    }

    if (nextSort) {
      setSort(nextSort);
    }
  }, [searchParams]);

  const categories = ["All", "Men", "Women", "Accessories"];
  const sizes = ["All", "XS", "S", "M", "L", "XL", "One Size"];
  const colors = ["All", "Obsidian", "Stone", "Espresso", "Onyx", "Ink", "Black"];

  const filteredProducts = products
    .filter((product) => (selectedCategory === "All" ? true : product.collection === selectedCategory))
    .filter((product) => (selectedSize === "All" ? true : product.sizes.includes(selectedSize)))
    .filter((product) => (selectedColor === "All" ? true : product.colors.includes(selectedColor)))
    .filter((product) => product.price <= priceCap)
    .sort((a, b) => {
      if (sort === "latest") {
        return b.reviewCount - a.reviewCount;
      }

      if (sort === "price-low") {
        return a.price - b.price;
      }

      if (sort === "price-high") {
        return b.price - a.price;
      }

      return Number(b.trending) - Number(a.trending) || b.rating - a.rating;
    });

  return (
    <div className="grid gap-6 lg:grid-cols-[320px,1fr]">
      <GlassCard className={`h-fit p-5 ${showFilters ? "block" : "hidden"} lg:block`}>
        <div className="space-y-7">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Category</p>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-sm transition ${
                    selectedCategory === category
                      ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                      : "border border-white/10 text-foreground/65 hover:bg-white/5"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Price</p>
            <input
              type="range"
              min={40}
              max={160}
              value={priceCap}
              onChange={(event) => setPriceCap(Number(event.target.value))}
              className="w-full accent-cyan-400"
            />
            <p className="text-sm text-foreground/68">Up to ${priceCap}</p>
          </div>

          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Size</p>
            <div className="flex flex-wrap gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`rounded-full px-4 py-2 text-sm transition ${
                    selectedSize === size
                      ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                      : "border border-white/10 text-foreground/65 hover:bg-white/5"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Color</p>
            <div className="flex flex-wrap gap-2">
              {colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  className={`rounded-full px-4 py-2 text-sm transition ${
                    selectedColor === color
                      ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                      : "border border-white/10 text-foreground/65 hover:bg-white/5"
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="space-y-6">
        <GlassCard className="flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Filtered results</p>
            <p className="mt-2 font-display text-2xl font-semibold">{filteredProducts.length} products found</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowFilters((value) => !value)}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-3 text-sm text-foreground/70 lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="rounded-full border border-white/10 bg-transparent px-4 py-3 text-sm text-foreground/70 outline-none"
            >
              <option value="popular">Popular</option>
              <option value="latest">Latest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
            <div className="flex items-center gap-2 rounded-full border border-white/10 p-1">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`rounded-full p-2 ${viewMode === "grid" ? "bg-white/12" : ""}`}
                aria-label="Grid view"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`rounded-full p-2 ${viewMode === "list" ? "bg-white/12" : ""}`}
                aria-label="List view"
              >
                <Rows3 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </GlassCard>

        <div className={viewMode === "grid" ? "grid gap-5 md:grid-cols-2 xl:grid-cols-3" : "space-y-5"}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} view={viewMode} />
          ))}
        </div>
      </div>
    </div>
  );
}
