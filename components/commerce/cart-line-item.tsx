"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { useCart } from "@/components/providers/cart-provider";
import type { CartItem } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

type CartLineItemProps = {
  item: CartItem;
};

export function CartLineItem({ item }: CartLineItemProps) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="glass-panel grid gap-4 rounded-[28px] p-4 md:grid-cols-[140px,1fr,auto] md:items-center">
      <div className="relative aspect-square overflow-hidden rounded-[20px]">
        <Image src={item.image} alt={item.name} fill sizes="140px" className="object-cover" />
      </div>
      <div className="space-y-3">
        <div className="space-y-1">
          <Link href={`/products/${item.slug}`} className="font-display text-2xl font-semibold">
            {item.name}
          </Link>
          <p className="text-sm text-foreground/62">
            {item.color} / {item.size}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-full border border-white/10 p-1">
            <button
              type="button"
              onClick={() => updateQuantity(item.cartKey, item.quantity - 1)}
              className="rounded-full p-2"
              aria-label="Decrease quantity"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-8 text-center text-sm">{item.quantity}</span>
            <button
              type="button"
              onClick={() => updateQuantity(item.cartKey, item.quantity + 1)}
              className="rounded-full p-2"
              aria-label="Increase quantity"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => removeItem(item.cartKey)}
            className="inline-flex items-center gap-2 text-sm text-foreground/58"
          >
            <Trash2 className="h-4 w-4" />
            Remove
          </button>
        </div>
      </div>
      <div className="text-left md:text-right">
        <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Line total</p>
        <p className="mt-2 text-2xl font-semibold">{formatCurrency(item.price * item.quantity)}</p>
      </div>
    </div>
  );
}
