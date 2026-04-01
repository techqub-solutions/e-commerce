"use client";

import { Check, ShieldCheck, Truck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { useCart } from "@/components/providers/cart-provider";
import { GlassCard } from "@/components/ui/glass-card";
import { StarRating } from "@/components/ui/star-rating";
import type { Product } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

type ProductPurchasePanelProps = {
  product: Product;
};

export function ProductPurchasePanel({ product }: ProductPurchasePanelProps) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const { addItem } = useCart();
  const router = useRouter();

  return (
    <GlassCard className="space-y-6 p-6 md:p-7">
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {product.badges.map((badge) => (
            <span
              key={badge}
              className="glass-chip rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-foreground/72"
            >
              {badge}
            </span>
          ))}
        </div>
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">{product.collection}</p>
          <h1 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">{product.name}</h1>
          <p className="max-w-xl text-base leading-8 text-foreground/68">{product.description}</p>
        </div>
        <div className="flex items-center gap-3 text-sm text-foreground/62">
          <StarRating rating={product.rating} />
          <span>{product.rating.toFixed(1)}</span>
          <span>{product.reviewCount} verified reviews</span>
        </div>
        <div className="flex items-end gap-3">
          <p className="text-3xl font-semibold">{formatCurrency(product.price)}</p>
          {product.originalPrice ? (
            <p className="pb-1 text-base text-foreground/40 line-through">
              {formatCurrency(product.originalPrice)}
            </p>
          ) : null}
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Color</p>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => setSelectedColor(color)}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  selectedColor === color
                    ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                    : "border border-white/10 text-foreground/68 hover:bg-white/5"
                }`}
              >
                {color}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Size</p>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  selectedSize === size
                    ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                    : "border border-white/10 text-foreground/68 hover:bg-white/5"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <button
          type="button"
          onClick={() => addItem(product, { color: selectedColor, size: selectedSize })}
          className="rounded-full border border-white/12 px-5 py-4 text-sm font-medium text-foreground transition hover:bg-white/5"
        >
          Add to cart
        </button>
        <button
          type="button"
          onClick={() => {
            addItem(product, { color: selectedColor, size: selectedSize });
            router.push("/checkout");
          }}
          className="rounded-full bg-slate-950 px-5 py-4 text-sm font-medium text-white transition hover:opacity-92 dark:bg-white dark:text-slate-950"
        >
          Buy now
        </button>
      </div>

      <div className="grid gap-3 rounded-[24px] border border-white/10 p-4 text-sm text-foreground/68">
        <div className="flex items-start gap-3">
          <Truck className="mt-0.5 h-4 w-4 text-cyan-300" />
          <span>Free express delivery above $150. Ships in 24 hours from regional hubs.</span>
        </div>
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-4 w-4 text-cyan-300" />
          <span>Secure checkout via Stripe or Razorpay with server-side secret handling.</span>
        </div>
        <div className="flex items-start gap-3">
          <Check className="mt-0.5 h-4 w-4 text-cyan-300" />
          <span>30-day performance guarantee with hassle-free size exchange.</span>
        </div>
      </div>
    </GlassCard>
  );
}
