"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { CartLineItem } from "@/components/commerce/cart-line-item";
import { useCart } from "@/components/providers/cart-provider";
import { GlassCard } from "@/components/ui/glass-card";
import { formatCurrency } from "@/lib/utils";

export function CartPage() {
  const { hydrated, items, subtotal } = useCart();
  const [discountCode, setDiscountCode] = useState("MOVE10");

  const discount = useMemo(() => (discountCode.toUpperCase() === "MOVE10" ? subtotal * 0.1 : 0), [discountCode, subtotal]);
  const shipping = subtotal > 150 ? 0 : 18;
  const total = subtotal - discount + shipping;

  if (!hydrated) {
    return <GlassCard className="p-8 text-sm text-foreground/62">Hydrating your cart...</GlassCard>;
  }

  if (!items.length) {
    return (
      <GlassCard className="space-y-5 p-8 text-center">
        <h1 className="font-display text-4xl font-semibold">Your cart is empty</h1>
        <p className="text-sm leading-7 text-foreground/68">
          Start with the trending edit and your selections will update here instantly.
        </p>
        <Link
          href="/products"
          className="inline-flex rounded-full bg-slate-950 px-5 py-4 text-sm font-medium text-white dark:bg-white dark:text-slate-950"
        >
          Shop products
        </Link>
      </GlassCard>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr,360px]">
      <div className="space-y-4">
        {items.map((item) => (
          <CartLineItem key={item.cartKey} item={item} />
        ))}
      </div>
      <GlassCard className="h-fit space-y-5 p-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Order summary</p>
          <h2 className="mt-2 font-display text-3xl font-semibold">Ready to check out</h2>
        </div>
        <label className="grid gap-2 text-sm text-foreground/68">
          Discount code
          <input
            value={discountCode}
            onChange={(event) => setDiscountCode(event.target.value)}
            className="rounded-2xl border border-white/10 bg-transparent px-4 py-3 outline-none"
          />
        </label>
        <div className="space-y-3 text-sm text-foreground/68">
          <div className="flex items-center justify-between">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Discount</span>
            <span>-{formatCurrency(discount)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Shipping</span>
            <span>{shipping === 0 ? "Free" : formatCurrency(shipping)}</span>
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-3 text-base font-semibold text-foreground">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>
        <Link
          href="/checkout"
          className="inline-flex w-full justify-center rounded-full bg-slate-950 px-5 py-4 text-sm font-medium text-white dark:bg-white dark:text-slate-950"
        >
          Proceed to checkout
        </Link>
      </GlassCard>
    </div>
  );
}
