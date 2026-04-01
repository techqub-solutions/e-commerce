"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useAuth } from "@/components/providers/auth-provider";
import { useCart } from "@/components/providers/cart-provider";
import { useWishlist } from "@/components/providers/wishlist-provider";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Shop", href: "/products" },
  { label: "New In", href: "/products?sort=latest" },
  { label: "Account", href: "/account" },
  { label: "Admin", href: "/admin" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount } = useCart();
  const { items } = useWishlist();
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-50 px-4 py-3 md:px-6">
      <div className="mx-auto max-w-7xl rounded-[30px] bg-gradient-to-b from-background/75 to-transparent p-1 backdrop-blur-sm">
        <div className="glass-panel flex items-center justify-between gap-3 rounded-full px-4 py-3 md:px-6">
          <Link href="/" className="flex min-w-0 flex-1 items-center gap-3 lg:flex-none">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 via-white to-fuchsia-400 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-400/20">
              M
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-base font-semibold tracking-[0.04em] sm:text-lg">
                Muscularity <span className="hidden sm:inline">Fitness</span>
              </p>
              <p className="hidden text-[10px] uppercase tracking-[0.2em] text-foreground/55 sm:block">
                Premium Performancewear
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-foreground/70 lg:flex">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-foreground">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              className="glass-chip flex h-11 w-11 items-center justify-center rounded-full text-foreground/80 transition hover:scale-[1.03]"
              aria-label="Search"
            >
              <Search className="h-4 w-4" />
            </button>
            <Link
              href="/account"
              className="glass-chip flex h-11 w-11 items-center justify-center rounded-full text-foreground/80 transition hover:scale-[1.03]"
              aria-label="Account"
            >
              <UserRound className="h-4 w-4" />
            </Link>
            <Link
              href="/account#wishlist"
              className="glass-chip relative flex h-11 w-11 items-center justify-center rounded-full text-foreground/80 transition hover:scale-[1.03]"
              aria-label="Wishlist"
            >
              <Heart className="h-4 w-4" />
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[10px] font-semibold text-slate-950 dark:bg-cyan-300">
                {items.length}
              </span>
            </Link>
            <Link
              href="/cart"
              className="glass-chip relative flex h-11 w-11 items-center justify-center rounded-full text-foreground/80 transition hover:scale-[1.03]"
              aria-label="Cart"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[10px] font-semibold text-slate-950 dark:bg-cyan-300">
                {itemCount}
              </span>
            </Link>
            <ThemeToggle />
            <Link
              href={user ? "/account" : "/sign-in"}
              className="rounded-full border border-white/20 bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:opacity-92 dark:bg-white dark:text-slate-950"
              style={
                user
                  ? undefined
                  : {
                      color: "#ffffff",
                      backgroundColor: "#020617",
                    }
              }
            >
              <span style={user ? undefined : { color: "#ffffff" }}>
                {user ? "Dashboard" : "Sign in"}
              </span>
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              className="glass-chip flex h-11 w-11 items-center justify-center rounded-full"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mx-auto mt-3 max-w-7xl px-1 lg:hidden"
          >
            <div className="glass-panel rounded-[28px] p-4">
              <div className="grid gap-3">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-2xl border border-white/10 px-4 py-3 text-sm text-foreground/78 transition hover:bg-white/5"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Link
                    href="/cart"
                    className={cn(
                      "rounded-2xl border border-white/10 px-4 py-3 text-sm text-foreground/78",
                    )}
                    onClick={() => setMobileOpen(false)}
                  >
                    Cart ({itemCount})
                  </Link>
                  <Link
                    href={user ? "/account" : "/sign-in"}
                    className="rounded-2xl bg-slate-950 px-4 py-3 text-center text-sm font-medium text-white dark:bg-white dark:text-slate-950"
                    style={
                      user
                        ? undefined
                        : {
                            color: "#ffffff",
                            backgroundColor: "#020617",
                          }
                    }
                    onClick={() => setMobileOpen(false)}
                  >
                    <span style={user ? undefined : { color: "#ffffff" }}>
                      {user ? "Dashboard" : "Sign in"}
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
