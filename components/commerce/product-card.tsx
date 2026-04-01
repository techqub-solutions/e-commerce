"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Heart, ShoppingBag, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { useCart } from "@/components/providers/cart-provider";
import { useWishlist } from "@/components/providers/wishlist-provider";
import { StarRating } from "@/components/ui/star-rating";
import type { Product } from "@/lib/types";
import { cn, formatCurrency } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
  view?: "grid" | "list";
};

export function ProductCard({ product, view = "grid" }: ProductCardProps) {
  const [rotation, setRotation] = useState({ rotateX: 0, rotateY: 0 });
  const { addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(product.id);

  const wrapperClassName =
    view === "list"
      ? "grid gap-5 p-4 md:grid-cols-[280px,1fr]"
      : "space-y-4 p-4";

  return (
    <motion.article
      className="glass-panel noise-mask group relative overflow-hidden rounded-[30px]"
      onMouseMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = event.clientX - bounds.left;
        const y = event.clientY - bounds.top;
        const rotateY = ((x / bounds.width) * 2 - 1) * 7;
        const rotateX = ((y / bounds.height) * -2 + 1) * 7;
        setRotation({ rotateX, rotateY });
      }}
      onMouseLeave={() => setRotation({ rotateX: 0, rotateY: 0 })}
      style={{ transformStyle: "preserve-3d" }}
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
    >
      <div className={wrapperClassName}>
        <motion.div
          className="relative overflow-hidden rounded-[24px]"
          animate={rotation}
          transition={{ type: "spring", stiffness: 160, damping: 20 }}
        >
          <Link href={`/products/${product.slug}`} className="block">
            <div
              className={cn(
                "relative overflow-hidden",
                view === "list" ? "aspect-square" : "aspect-[4/5]",
              )}
            >
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                sizes={view === "list" ? "(max-width: 768px) 100vw, 280px" : "(max-width: 768px) 100vw, 33vw"}
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-white/10" />
            </div>
          </Link>

          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            {product.badges.slice(0, 2).map((badge) => (
              <span
                key={badge}
                className="glass-chip rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-white"
              >
                {badge}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            className="glass-chip absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-white transition hover:scale-105"
            aria-label="Toggle wishlist"
          >
            <Heart className={cn("h-4 w-4", wishlisted ? "fill-current text-pink-300" : "")} />
          </button>
        </motion.div>

        <div className="flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-foreground/50">
              <Sparkles className="h-3.5 w-3.5" />
              {product.collection}
            </div>
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div className="space-y-2">
                <Link href={`/products/${product.slug}`} className="block">
                  <h3 className="font-display text-2xl font-semibold tracking-tight">{product.name}</h3>
                </Link>
                <p className="max-w-md text-sm leading-7 text-foreground/65">{product.tagline}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold">{formatCurrency(product.price)}</p>
                {product.originalPrice ? (
                  <p className="text-sm text-foreground/45 line-through">
                    {formatCurrency(product.originalPrice)}
                  </p>
                ) : null}
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm text-foreground/62">
              <StarRating rating={product.rating} />
              <span>{product.rating.toFixed(1)}</span>
              <span>{product.reviewCount} reviews</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {product.colors.slice(0, 3).map((color) => (
              <span key={color} className="rounded-full border border-white/10 px-3 py-1 text-xs text-foreground/62">
                {color}
              </span>
            ))}
            <button
              type="button"
              onClick={() =>
                addItem(product, {
                  color: product.colors[0],
                  size: product.sizes[0],
                })
              }
              className="ml-auto inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-3 text-sm font-medium text-white transition hover:opacity-90 dark:bg-white dark:text-slate-950"
            >
              <ShoppingBag className="h-4 w-4" />
              Quick add
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="pointer-events-none absolute inset-x-8 bottom-6 h-px bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent"
        />
      </AnimatePresence>
    </motion.article>
  );
}
