"use client";

import { Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

import { ProductCard } from "@/components/commerce/product-card";
import { GlassCard } from "@/components/ui/glass-card";
import type { Product } from "@/lib/types";

type RecommendationStripProps = {
  productId: string;
};

type RecommendationResponse = {
  products: Product[];
  rationale: string;
};

export function RecommendationStrip({ productId }: RecommendationStripProps) {
  const [response, setResponse] = useState<RecommendationResponse | null>(null);

  useEffect(() => {
    async function loadRecommendations() {
      const nextResponse = await fetch(`/api/recommendations?productId=${productId}`);
      const data = (await nextResponse.json()) as RecommendationResponse;
      setResponse(data);
    }

    void loadRecommendations();
  }, [productId]);

  if (!response) {
    return (
      <GlassCard className="p-6 text-sm text-foreground/68">
        Loading AI product recommendations...
      </GlassCard>
    );
  }

  return (
    <section className="space-y-6">
      <GlassCard className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-foreground/62">
            <Sparkles className="h-3.5 w-3.5" />
            AI-based recommendations
          </div>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight">
            Suggested by training intent
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-7 text-foreground/68">{response.rationale}</p>
      </GlassCard>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {response.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
