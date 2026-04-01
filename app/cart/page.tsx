import type { Metadata } from "next";

import { CartPage } from "@/components/commerce/cart-page";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review your premium activewear selections, adjust quantities, and apply discount codes.",
};

export default function CartRoutePage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 md:px-6">
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Cart</p>
        <h1 className="font-display text-5xl font-semibold tracking-tight md:text-6xl">Your selected pieces</h1>
      </div>
      <CartPage />
    </div>
  );
}
