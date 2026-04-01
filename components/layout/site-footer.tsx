import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="px-4 pb-8 pt-20 md:px-6">
      <div className="glass-panel mx-auto grid max-w-7xl gap-8 rounded-[32px] px-6 py-8 md:grid-cols-[1.3fr,1fr,1fr,1fr] md:px-8">
        <div className="space-y-4">
          <p className="font-display text-2xl font-semibold tracking-[0.08em]">Muscularity Fitness</p>
          <p className="max-w-sm text-sm leading-7 text-foreground/65">
            Premium performancewear with a liquid glass commerce experience built for modern D2C
            conversion.
          </p>
        </div>
        <div className="space-y-3 text-sm text-foreground/72">
          <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Shop</p>
          <Link href="/products">All products</Link>
          <Link href="/products?category=Men">Men</Link>
          <Link href="/products?category=Women">Women</Link>
        </div>
        <div className="space-y-3 text-sm text-foreground/72">
          <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Support</p>
          <Link href="/cart">Cart</Link>
          <Link href="/checkout">Checkout</Link>
          <Link href="/account">Account</Link>
        </div>
        <div className="space-y-3 text-sm text-foreground/72">
          <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Company</p>
          <Link href="/">Brand story</Link>
          <Link href="/admin">Admin</Link>
          <Link href="/sign-in">Sign in</Link>
        </div>
      </div>
    </footer>
  );
}
