"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import { ProductCard } from "@/components/commerce/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Product } from "@/lib/types";

type TrendingCarouselProps = {
  products: Product[];
};

export function TrendingCarousel({ products }: TrendingCarouselProps) {
  return (
    <section className="space-y-8">
      <SectionHeading
        eyebrow="Trending Now"
        title="The high-velocity edit"
        description="Best sellers and fresh drops styled to convert like a top-tier D2C flagship."
        action={
          <Link
            href="/products"
            className="rounded-full border border-white/15 px-4 py-3 text-sm text-foreground/72 transition hover:bg-white/5"
          >
            Shop all
          </Link>
        }
      />
      <div className="scrollbar-none -mx-4 overflow-x-auto px-4 md:-mx-6 md:px-6">
        <motion.div
          className="flex min-w-max gap-5"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.08,
              },
            },
          }}
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 },
              }}
              className="w-[320px] md:w-[360px]"
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
