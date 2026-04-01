"use client";

import { CheckCircle2, CreditCard, MapPinned, Wallet } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";

import { useCart } from "@/components/providers/cart-provider";
import { GlassCard } from "@/components/ui/glass-card";
import { formatCurrency } from "@/lib/utils";

type CheckoutResult = {
  success: boolean;
  gateway: string;
  message: string;
};

export function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [gateway, setGateway] = useState<"stripe" | "razorpay">("stripe");
  const [statusMessage, setStatusMessage] = useState("");
  const shipping = subtotal > 150 ? 0 : 18;
  const total = subtotal + shipping;
  const summaryItems = useMemo(() => items, [items]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        gateway,
        items: summaryItems,
        total,
      }),
    });

    const data = (await response.json()) as CheckoutResult;
    setStatusMessage(data.message);

    if (data.success) {
      clearCart();
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr,380px]">
      <form onSubmit={handleSubmit} className="space-y-6">
        <GlassCard className="space-y-5 p-6">
          <div className="flex items-center gap-3">
            <MapPinned className="h-5 w-5 text-cyan-300" />
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Delivery</p>
              <h2 className="mt-1 font-display text-3xl font-semibold">Shipping details</h2>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { label: "First name", value: "Avery" },
              { label: "Last name", value: "Cole" },
              { label: "Email", value: "avery@muscularityfitness.com" },
              { label: "Phone", value: "+1 202 555 0148" },
              { label: "Address", value: "17 Mercer Street" },
              { label: "City", value: "New York" },
              { label: "State", value: "NY" },
              { label: "Postal code", value: "10013" },
            ].map((field) => (
              <label key={field.label} className="grid gap-2 text-sm text-foreground/68">
                {field.label}
                <input
                  defaultValue={field.value}
                  className="rounded-2xl border border-white/10 bg-transparent px-4 py-3 outline-none"
                />
              </label>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="space-y-5 p-6">
          <div className="flex items-center gap-3">
            <CreditCard className="h-5 w-5 text-cyan-300" />
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Payment</p>
              <h2 className="mt-1 font-display text-3xl font-semibold">Choose your gateway</h2>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { key: "stripe", label: "Stripe", note: "Cards, wallets, Link" },
              { key: "razorpay", label: "Razorpay", note: "UPI, cards, wallets" },
            ].map((option) => (
              <button
                key={option.key}
                type="button"
                onClick={() => setGateway(option.key as "stripe" | "razorpay")}
                className={`rounded-[24px] border p-5 text-left transition ${
                  gateway === option.key
                    ? "border-cyan-300/60 bg-cyan-300/10"
                    : "border-white/10 hover:bg-white/5"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Wallet className="h-5 w-5" />
                  <div>
                    <p className="font-medium">{option.label}</p>
                    <p className="text-sm text-foreground/60">{option.note}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <button
            type="submit"
            className="inline-flex w-full justify-center rounded-full bg-slate-950 px-5 py-4 text-sm font-medium text-white dark:bg-white dark:text-slate-950"
          >
            Complete secure checkout
          </button>
          {statusMessage ? (
            <div className="inline-flex items-center gap-2 text-sm text-cyan-300">
              <CheckCircle2 className="h-4 w-4" />
              {statusMessage}
            </div>
          ) : null}
        </GlassCard>
      </form>

      <GlassCard className="h-fit space-y-5 p-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Order summary</p>
          <h2 className="mt-2 font-display text-3xl font-semibold">Your edit</h2>
        </div>
        <div className="space-y-3">
          {summaryItems.map((item) => (
            <div key={item.cartKey} className="flex items-center justify-between text-sm text-foreground/68">
              <span>
                {item.name} x{item.quantity}
              </span>
              <span>{formatCurrency(item.price * item.quantity)}</span>
            </div>
          ))}
        </div>
        <div className="space-y-3 border-t border-white/10 pt-3 text-sm text-foreground/68">
          <div className="flex items-center justify-between">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Shipping</span>
            <span>{shipping === 0 ? "Free" : formatCurrency(shipping)}</span>
          </div>
          <div className="flex items-center justify-between text-base font-semibold text-foreground">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
