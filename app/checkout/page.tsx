import type { Metadata } from "next";

import { CheckoutPage } from "@/components/commerce/checkout-page";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your order with a premium secure checkout flow.",
};

export default function CheckoutRoutePage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 md:px-6">
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Checkout</p>
        <h1 className="font-display text-5xl font-semibold tracking-tight md:text-6xl">Secure payment</h1>
      </div>
      <CheckoutPage />
    </div>
  );
}
